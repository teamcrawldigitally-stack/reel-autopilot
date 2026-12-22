// Quiet hours for a queue: "quietHours": {"from": "23:00", "to": "11:00"} in queue/<page>/manifest.json means no
// scheduled run posts between those clock times (in the given zone, IST by default). The window may wrap midnight.
// GitHub runs scheduled backups hours late; without this they posted the next day's reel just after midnight.
const HHMM = /^([01]\d|2[0-3]):([0-5]\d)$/;

const minutes = (v, name) => {
  const m = typeof v === "string" ? v.match(HHMM) : null;
  if (!m) throw new Error(`quietHours.${name} must be "HH:MM" (24-hour), not ${JSON.stringify(v)}`);
  return Number(m[1]) * 60 + Number(m[2]);
};

export const clockMinutes = (date, tz = "Asia/Kolkata") => {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  return get("hour") * 60 + get("minute");
};

// true when `date` falls inside the window [from, to); a missing window is never quiet.
export const inQuietHours = (quiet, date = new Date(), tz = "Asia/Kolkata") => {
  if (quiet === undefined || quiet === null) return false;
  if (typeof quiet !== "object" || Array.isArray(quiet)) throw new Error(`quietHours must be {"from": "HH:MM", "to": "HH:MM"}, not ${JSON.stringify(quiet)}`);
  const from = minutes(quiet.from, "from");
  const to = minutes(quiet.to, "to");
  if (from === to) throw new Error(`quietHours.from and .to are both ${quiet.from}; that window is ambiguous`);
  const now = clockMinutes(date, quiet.timezone ?? tz);
  return from < to ? now >= from && now < to : now >= from || now < to;
};
