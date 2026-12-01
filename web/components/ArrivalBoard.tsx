"use client";
import { useState } from "react";
import type { Batch } from "@/lib/api";
import RouteStrip from "./RouteStrip";
import s from "./ArrivalBoard.module.css";

const MODE = { bicycle: "Bicycle", local_train: "Local train", scooter: "Scooter" } as const;

function arrivalParts(pickup: string, minutes: number) {
  const [h, m] = (pickup || "11:30").split(":").map(Number);
  const t = new Date(2026, 0, 1, h, m + Math.round(minutes));
  const hh = t.getHours() % 12 || 12, mm = String(t.getMinutes()).padStart(2, "0");
  return { time: `${hh}:${mm}`, period: t.getHours() < 12 ? "am" : "pm" };
}

export default function ArrivalBoard({ batch, minutes, pickup, problem, pending }:
  { batch: Batch; minutes: number | null; pickup: string; problem?: string; pending: boolean }) {
  const [copyStatus, setCopyStatus] = useState("");
  const n = batch.handovers ?? 0;
  const copyEstimate = async () => {
    if (minutes === null) return;
    setCopyStatus("");
    const { time, period } = arrivalParts(pickup, minutes);
    const summary = [
      "Tiffin relay delivery estimate",
      `Estimated arrival: ${time} ${period}`,
      `Pickup: ${pickup}`,
      `Relay time: ${Math.round(minutes)} minutes`,
      `Route: ${MODE[batch.transport]}, ${batch.distance_km ?? "?"} km, ${n} handover${n === 1 ? "" : "s"}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("Estimate copied. Ready to share.");
    } catch {
      setCopyStatus("Could not copy. Check this browser's clipboard access.");
    }
  };

  const eta = minutes === null ? null : arrivalParts(pickup, minutes);
  return (
    <div className={s.board} aria-live="polite">
      <div className={pending ? s.stale : undefined}>
        <p className={s.when}>Lunch reaches the desk at</p>
        <p className={s.clock}>
          {eta === null ? "--:--" : <>{eta.time}<small>{eta.period}</small></>}
        </p>
        <p className={s.mins}>
          {problem ? <span className={s.problem}>{problem}</span>
            : minutes === null ? "Working out the relay"
            : <><b>{Math.round(minutes)} minutes</b> after a {pickup} pick-up</>}
        </p>
      </div>
      <div className={s.route}>
        <RouteStrip mode={batch.transport} handovers={n} minutes={minutes} />
        <div className={s.legend}>
          <span>Home kitchen</span>
          <span>{MODE[batch.transport]}, {batch.distance_km ?? "?"} km, {n} handover{n === 1 ? "" : "s"}</span>
          <span>Office desk</span>
        </div>
      </div>
      <div className={s.share}>
        <button className="btn ghost" type="button" onClick={copyEstimate} disabled={minutes === null || pending || !!problem}>
          Copy estimate
        </button>
        <span role="status" aria-live="polite">{copyStatus}</span>
      </div>
    </div>
  );
}
