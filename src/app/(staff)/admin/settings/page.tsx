import { requireHead } from "@/lib/auth";
import { clampInt, getSettings, saveSettings } from "@/lib/settings";
import { go, str, type SP } from "@/lib/nav";
import { Flash } from "@/components/Flash";

async function save(fd: FormData) {
  "use server";
  await requireHead();
  await saveSettings({
    academyName: str(fd, "academyName", 80) || "Academy",
    feeDueDay: String(clampInt(fd.get("feeDueDay"), 1, 28, 10)),
    assistantEditDays: String(clampInt(fd.get("assistantEditDays"), 1, 60, 3)),
    countryCode: str(fd, "countryCode", 4).replace(/\D/g, "") || "91",
  });
  go("/admin/settings", { ok: "Settings saved." });
}

export default async function SettingsPage({ searchParams }: { searchParams: SP }) {
  await requireHead();
  const sp = await searchParams;
  const s = await getSettings();
  return (
    <div className="narrow">
      <div className="page-head"><h1>Settings</h1></div>
      <Flash ok={sp.ok} err={sp.err} />
      <form action={save} className="card">
        <div className="field"><label>Academy name (shown to parents)</label><input name="academyName" type="text" defaultValue={s.academyName} /></div>
        <div className="field">
          <label>Fee due day of the month (1–28)</label>
          <input name="feeDueDay" type="number" min={1} max={28} defaultValue={s.feeDueDay} />
          <small>Until this day an unpaid current month shows as “due by the {s.feeDueDay}th”. After it, it shows as overdue.</small>
        </div>
        <div className="field">
          <label>How many days back assistants can mark attendance</label>
          <input name="assistantEditDays" type="number" min={1} max={60} defaultValue={s.assistantEditDays} />
          <small>1 = today only. Head coaches can always change any date.</small>
        </div>
        <div className="field">
          <label>Country code for WhatsApp links</label>
          <input name="countryCode" type="text" inputMode="numeric" defaultValue={s.countryCode} />
          <small>Added in front of 10-digit phone numbers. India is 91.</small>
        </div>
        <button className="btn btn-primary" type="submit">Save</button>
      </form>
    </div>
  );
}
