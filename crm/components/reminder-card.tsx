import { sendJobReminder } from "@/lib/actions";
import { fmtDate, fmtStamp, fmtTime } from "@/lib/format";
import { getSettings } from "@/lib/db";
import { emailConfigured, smsConfigured, type JobMessage } from "@/lib/messaging";
import { autoReminderTime, reminderPreview } from "@/lib/reminders";
import { ActionForm, SubmitButton } from "./forms";
import { Card } from "./ui";

/** Job page: preview and send the appointment reminder, and say when the automatic one goes out. */
export function ReminderCard({
  job,
  phone,
  email,
  messages,
  tz,
  isAdmin,
}: {
  job: { id: number; scheduled_start: string | null; status: string; reminder_sent_for?: string | null };
  phone: string;
  email: string;
  messages: JobMessage[];
  tz: string;
  isAdmin: boolean;
}) {
  if (!job.scheduled_start || job.status === "completed" || job.status === "canceled") return null;
  const preview = reminderPreview(job.id);
  if (!preview) return null;
  const s = getSettings();
  const sms = smsConfigured(s);
  const mail = emailConfigured(s);
  const last = messages.find((m) => m.kind === "reminder");
  const remindedThisTime = job.reminder_sent_for === job.scheduled_start;
  const auto = autoReminderTime(job.scheduled_start);

  let status: React.ReactNode;
  if (last?.status === "failed") status = <span className="text-rose-700">Last reminder couldn&apos;t be sent: {last.error}</span>;
  else if (remindedThisTime) status = <>Reminder sent{last?.sent_at ? ` ${fmtStamp(last.sent_at, tz)}` : ""}{last ? ` to ${last.recipient}` : ""}.</>;
  else if (s.reminder_auto === "1" && (sms || mail)) status = <>Goes out automatically {fmtDate(auto.slice(0, 10), { weekday: "short", year: undefined })} at {fmtTime(auto)}.</>;
  else status = <>Not sent yet.{isAdmin && s.reminder_auto !== "1" && <> Automatic reminders are off (Settings → Appointment reminders).</>}</>;

  return (
    <Card title="Appointment reminder">
      <div className="space-y-3 text-sm">
        <p className="text-stone-600">{status}</p>
        <blockquote className="whitespace-pre-line rounded-lg bg-stone-50 p-3 text-stone-800">{preview.sms}</blockquote>
        <ActionForm action={sendJobReminder} className="space-y-3">
          <input type="hidden" name="job_id" value={job.id} />
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <label className={`flex items-center gap-2 ${phone ? "" : "opacity-50"}`}>
              <input type="checkbox" name="sms" defaultChecked={!!phone} disabled={!phone} className="h-4 w-4 accent-amber-500" />
              Text {phone || "(no mobile #)"}
              {phone && !sms && <span className="text-xs text-stone-400">· from your phone</span>}
            </label>
            <label className={`flex items-center gap-2 ${email ? "" : "opacity-50"}`}>
              <input type="checkbox" name="email" defaultChecked={!phone && !!email} disabled={!email} className="h-4 w-4 accent-amber-500" />
              Email {email ? <span className="break-all">{email}</span> : "(no email)"}
              {email && !mail && <span className="text-xs text-stone-400">· from your email app</span>}
            </label>
          </div>
          <SubmitButton className="btn-dark w-full justify-center" pendingText="Sending…">
            {remindedThisTime ? "Send reminder again" : "Send reminder now"}
          </SubmitButton>
        </ActionForm>
        <p className="text-xs text-stone-400">Customer replies come to your Twilio number{s.sms_forward_to ? " and are forwarded to your cell" : ""}.</p>
      </div>
    </Card>
  );
}
