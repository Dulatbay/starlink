export type Dhms = {
    days: number;
    hours: number;
    mins: number;
    secs: number;
    ms: number;
};

export const pad2 = (n: number) => n.toString().padStart(2, "0");

export const diffDHMS = (until: Date): Dhms => {
    const now = Date.now();
    const end = until.getTime();
    const ms = Math.max(0, end - now);
    const days = Math.floor(ms / 86_400_000);
    const hours = Math.floor((ms % 86_400_000) / 3_600_000);
    const mins = Math.floor((ms % 3_600_000) / 60_000);
    const secs = Math.floor((ms % 60_000) / 1_000);
    return {days, hours, mins, secs, ms};
};

export const formatDHMS = (t: Dhms) =>
    `${pad2(t.days)}:${pad2(t.hours)}:${pad2(t.mins)}:${pad2(t.secs)}`;

import {useEffect, useMemo, useState} from "react";

/**
 * useCountdown: returns the time remaining until the given end date,
 * updated every second and aligned to the next wall-clock second.
 */
export function useCountdown(endsAt: string | Date) {
    const endDate = useMemo(
        () => (typeof endsAt === "string" ? new Date(endsAt) : endsAt),
        [endsAt]
    );
    const [tState, setTState] = useState(() => diffDHMS(endDate));

    useEffect(() => {
        let id: number;
        const tick = () => {
            setTState(diffDHMS(endDate));
            const delay = 1000 - (Date.now() % 1000);
            id = window.setTimeout(tick, delay);
        };
        id = window.setTimeout(tick, 0);
        return () => clearTimeout(id);
    }, [endDate]);

    return {
        ...tState,
        formatted: formatDHMS(tState),
    };
}

