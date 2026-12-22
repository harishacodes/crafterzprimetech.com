import { useMemo } from "react";

function getIstStatus(): { isOnline: boolean; label: string } {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === "weekday")?.value || "Mon";
    const hour = Number(parts.find((p) => p.type === "hour")?.value || 12);
    const minute = Number(parts.find((p) => p.type === "minute")?.value || 0);
    const totalMinutes = hour * 60 + minute;

    const isWorkingDay = weekday !== "Sun";
    const isWorkingTime = totalMinutes >= 9 * 60 + 30 && totalMinutes < 19 * 60;

    if (isWorkingDay && isWorkingTime) {
      return {
        isOnline: true,
        label: "Online Now • Replies fast (Mon–Sat, IST)",
      };
    }
    return {
      isOnline: false,
      label: "Replies within 24h • Mon–Sat 9:30 AM – 7:00 PM IST",
    };
  } catch {
    return {
      isOnline: true,
      label: "Replies within 24h • Mon–Sat IST",
    };
  }
}

export function AvailabilityBadge() {
  const status = useMemo(() => getIstStatus(), []);

  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.08] border border-white/[0.12] text-[11px] font-medium text-white/90">
      <span
        aria-hidden="true"
        className={`w-2 h-2 rounded-full ${
          status.isOnline ? "bg-emerald-400" : "bg-[#86868b]"
        }`}
      />
      <span>{status.label}</span>
    </div>
  );
}
