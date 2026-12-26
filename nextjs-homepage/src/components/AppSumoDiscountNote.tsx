"use client";

import React, { useEffect, useState } from "react";

// Same end time as the site's AppSumo bar: the end of December 31, 2026 in Dhaka.
const DISCOUNT_END_MS = new Date("2027-01-01T00:00:00+06:00").getTime();

/** Renders its children only while the 15% launch discount runs. */
export default function AppSumoDiscountNote({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(true);

  useEffect(() => {
    setActive(Date.now() < DISCOUNT_END_MS);
  }, []);

  return active ? <>{children}</> : null;
}
