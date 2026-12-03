"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};

/**
 * Shows its children until a moment in time (an ISO date), then hides them.
 * The pages are static, so the check runs in the visitor's browser: an offer with an end date
 * disappears on that date without a rebuild. `fallback` is shown afterwards.
 */
export default function Until({ date, children, fallback = null }: { date: string; children: ReactNode; fallback?: ReactNode }) {
  const end = new Date(date).getTime();
  const open = useSyncExternalStore(subscribe, () => Date.now() < end, () => true);
  return <>{open ? children : fallback}</>;
}
