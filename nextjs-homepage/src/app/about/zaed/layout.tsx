import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("about/zaed");

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}
