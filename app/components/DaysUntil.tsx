"use client";

import { useEffect, useState } from "react";

export function DaysUntil({ date }: { date: string }) {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const event = new Date(date);
    const today = new Date();
    event.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    setDays(Math.max(0, Math.ceil((event.getTime() - today.getTime()) / 86_400_000)));
  }, [date]);

  return (
    <span className="mt-2 block min-h-7 text-lg font-medium tabular-nums text-neutral-900">
      {days !== null &&
        (days === 0
          ? "Godawari Hacks 2.0 is happening today!"
          : `${days} ${days === 1 ? "Day" : "Days"} until Godawari Hacks 2.0`)}
    </span>
  );
}
