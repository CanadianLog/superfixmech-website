import "server-only";
import { all, get, getSettings, run } from "./db";
import { getAddress, getJob, timeZone } from "./data";
import { addDays, todayIn } from "./format";
import { emailConfigured, fill, queueMessage, smsConfigured, toE164 } from "./messaging";

/**
 * Appointment reminders: "This is SuperFix Mechanical confirming your appointment this Friday, Dec 18,
 * between 9 AM and 12 PM at 50 Rothwell Dr for your KitchenAid fridge. Reply here if you need to change the time."
 *
 * Sent by hand from the job page, or automatically the day before at a set hour. jobs.reminder_sent_for
 * remembers which appointment time was reminded, so a rescheduled job gets a fresh reminder.
 */

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "9 AM", "9:30 AM" from "YYYY-MM-DDTHH:mm". */
function clock(local: string): string {
  const [h, m] = local.slice(11, 16).split(":").map(Number);
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h >= 12 ? "PM" : "AM"}`;
}

/** "today, Dec 18" / "tomorrow, Friday, Dec 18" / "this Friday, Dec 18" / "on Friday, Dec 18". */
export function dayPhrase(date: string, today: string): string {
  const [y, mo, d] = date.split("-").map(Number);
  const wd = WEEKDAYS[new Date(Date.UTC(y, mo - 1, d)).getUTCDay()];
  const md = `${MONTHS[mo - 1]} ${d}`;
  if (date === today) return `today, ${md}`;
  if (date === addDays(today, 1)) return `tomorrow, ${wd}, ${md}`;
  if (date > today && date <= addDays(today, 6)) return `this ${wd}, ${md}`;
  return `on ${wd}, ${md}`;
}

const NICE_APPLIANCE: Record<string, string> = { refrigerator: "fridge" };

export function reminderVars(jobId: number, today = todayIn(timeZone())): Record<string, string> | null {
  const s = getSettings();
  const job = getJob(jobId);
  if (!job?.scheduled_start) return null;
  const c = get<{ first_name: string; last_name: string; company: string }>("SELECT first_name, last_name, company FROM customers WHERE id = ?", job.customer_id);
  const a = getAddress(job.address_id);
  const start = job.scheduled_start;
  const end = job.scheduled_end && job.scheduled_end > start && job.scheduled_end.slice(0, 10) === start.slice(0, 10) ? job.scheduled_end : null;
  const window = end ? `between ${clock(start)} and ${clock(end)}` : `at ${clock(start)}`;
  const type = (job.appliance || "").trim();
  const appliance = [job.brand?.trim(), NICE_APPLIANCE[type.toLowerCase()] ?? type.toLowerCase()].filter(Boolean).join(" ");
  return {
    first_name: c?.first_name || c?.company || "there",
    company: s.company_name,
    phone: s.company_phone,
    when: `${dayPhrase(start.slice(0, 10), today)}, ${window}`,
    day: dayPhrase(start.slice(0, 10), today),
    time: window,
    address: a ? `${a.street}${a.unit ? ` #${a.unit}` : ""}`.trim() : "",
    appliance: appliance || "appliance",
    job_number: String(job.number),
  };
}

/** Fills a reminder template and tidies the gaps left by missing details (no address, etc.). */
export function reminderText(template: string, vars: Record<string, string>): string {
  return fill(template, vars)
    .replace(/ at (?=for |\.|,)/g, " ")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/ ([.,])/g, "$1");
}

export type ReminderPreview = { sms: string; email: string; subject: string };

export function reminderPreview(jobId: number): ReminderPreview | null {
  const vars = reminderVars(jobId);
  if (!vars) return null;
  const s = getSettings();
  return {
    sms: reminderText(s.tpl_reminder_sms, vars),
    email: reminderText(s.tpl_reminder_email, vars),
    subject: `Appointment ${vars.day} – ${s.company_name}`,
  };
}

/** When the automatic reminder for this appointment goes out ("YYYY-MM-DDTHH:mm" local), or null. */
export function autoReminderTime(start: string): string {
  const s = getSettings();
  const hour = Math.min(20, Math.max(9, Number(s.reminder_hour) || 10));
  return `${addDays(start.slice(0, 10), -1)}T${String(hour).padStart(2, "0")}:00`;
}

function localNow(tz: string): string {
  return localStamp(new Date().toISOString(), tz);
}

/** UTC ISO timestamp → "YYYY-MM-DDTHH:mm" in the business time zone. */
function localStamp(iso: string, tz: string): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
      .formatToParts(new Date(iso))
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

/** Sends the reminder for a job by the given channels. Used by the job page and the automatic sender. */
export async function sendReminder(jobId: number, channels: ("sms" | "email")[]): Promise<{ sent: string[]; problems: string[] }> {
  const s = getSettings();
  const job = getJob(jobId);
  const preview = reminderPreview(jobId);
  const sent: string[] = [];
  const problems: string[] = [];
  if (!job || !preview) return { sent, problems: ["this job has no appointment time"] };
  const c = get<{ id: number; phone: string; email: string }>("SELECT id, phone, email FROM customers WHERE id = ?", job.customer_id)!;
  for (const ch of channels) {
    if (ch === "sms") {
      if (!c.phone || !toE164(c.phone)) {
        problems.push("no mobile number on file");
        continue;
      }
      const r = await queueMessage({ kind: "reminder", channel: "sms", recipient: c.phone, body: preview.sms, customerId: c.id, jobId });
      if (r.ok) sent.push(`texted to ${c.phone}`);
      else problems.push(`text failed: ${r.error}`);
    } else {
      if (!c.email) {
        problems.push("no email on file");
        continue;
      }
      const r = await queueMessage({ kind: "reminder", channel: "email", recipient: c.email, subject: preview.subject, body: preview.email, customerId: c.id, jobId });
      if (r.ok) sent.push(`emailed to ${c.email}`);
      else problems.push(`email failed: ${r.error}`);
    }
  }
  if (sent.length) run("UPDATE jobs SET reminder_sent_for = ? WHERE id = ?", job.scheduled_start, jobId);
  return { sent, problems };
}

/**
 * Automatic reminders, checked by the once-a-minute worker. A job gets one when its reminder time has come
 * (the day before at the set hour), it is still at least an hour away, and that appointment time hasn't
 * been reminded yet. Texts go out 9 AM–8 PM only.
 */
export async function processDueReminders() {
  const s = getSettings();
  if (s.reminder_auto !== "1") return;
  const sms = smsConfigured(s);
  const email = emailConfigured(s);
  if (!sms && !email) return;
  const tz = timeZone();
  const now = localNow(tz);
  const hour = Number(now.slice(11, 13));
  if (hour < 9 || hour >= 20) return;
  const soonest = `${now.slice(0, 10)}T${String(Math.min(23, hour + 1)).padStart(2, "0")}:${now.slice(14, 16)}`;
  const horizon = `${addDays(now.slice(0, 10), 2)}T00:00`;
  const jobs = all<{ id: number; scheduled_start: string; created_at: string; phone: string; email: string }>(
    `SELECT j.id, j.scheduled_start, j.created_at, c.phone, c.email FROM jobs j JOIN customers c ON c.id = j.customer_id
      WHERE j.status IN ('scheduled','dispatched') AND j.scheduled_start IS NOT NULL
        AND j.scheduled_start > ? AND j.scheduled_start < ?
        AND (j.reminder_sent_for IS NULL OR j.reminder_sent_for != j.scheduled_start)`,
    soonest,
    horizon,
  );
  for (const j of jobs) {
    const due = autoReminderTime(j.scheduled_start);
    if (due > now) continue;
    // Booked after its reminder time (e.g. today for today): the customer just spoke to you, so skip it.
    if (localStamp(j.created_at, tz) > due) {
      run("UPDATE jobs SET reminder_sent_for = scheduled_start WHERE id = ?", j.id);
      continue;
    }
    const channel = sms && toE164(j.phone ?? "") ? "sms" : email && j.email ? "email" : null;
    if (!channel) {
      run("UPDATE jobs SET reminder_sent_for = scheduled_start WHERE id = ?", j.id); // nothing to send to; don't retry every minute
      continue;
    }
    await sendReminder(j.id, [channel]);
    // One attempt per appointment time; a failure shows on the job page so it can be resent by hand.
    run("UPDATE jobs SET reminder_sent_for = scheduled_start WHERE id = ?", j.id);
  }
}
