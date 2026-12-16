import { saveReminderSettings } from "@/lib/actions";
import { ActionForm, SubmitButton } from "./forms";
import { Card, Field } from "./ui";

/** Settings → Appointment reminders. */
export function ReminderSettingsCard({ s }: { s: Record<string, string> }) {
  const hours = Array.from({ length: 12 }, (_, i) => i + 9); // 9 AM – 8 PM
  return (
    <div id="reminders" className="mt-6 scroll-mt-6">
      <Card title="Appointment reminders">
        <ActionForm action={saveReminderSettings} className="space-y-4 text-sm">
          <p className="text-stone-600">
            Reminds customers of their appointment by text (or email when there&apos;s no mobile number). You can also send one any time from a job&apos;s page. Customers reply to your Twilio number.
          </p>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="reminder_auto" defaultChecked={s.reminder_auto === "1"} className="h-4 w-4 accent-amber-500" />
            Send reminders automatically the day before at
            <select name="reminder_hour" defaultValue={s.reminder_hour || "10"} className="input w-auto py-1">
              {hours.map((h) => (
                <option key={h} value={h}>
                  {h % 12 === 0 ? 12 : h % 12} {h >= 12 ? "PM" : "AM"}
                </option>
              ))}
            </select>
          </label>
          <p className="-mt-2 text-xs text-stone-400">A job booked after that time (for example today for tomorrow morning) is skipped, since the customer just booked. A rescheduled job gets a new reminder.</p>
          <Field label="Text message" hint="You can use {company}, {when}, {day}, {time}, {address}, {appliance}, {first_name}, {phone}. Example: “This is SuperFix Mechanical confirming your appointment this Friday, Dec 18, between 9 AM and 12 PM at 50 Rothwell Dr for your KitchenAid fridge.”">
            <textarea className="input min-h-20" name="tpl_reminder_sms" defaultValue={s.tpl_reminder_sms} />
          </Field>
          <Field label="Email">
            <textarea className="input min-h-32" name="tpl_reminder_email" defaultValue={s.tpl_reminder_email} />
          </Field>
          <div className="flex justify-end">
            <SubmitButton>Save</SubmitButton>
          </div>
        </ActionForm>
      </Card>
    </div>
  );
}
