import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("use-cases/video-production-studios");

export default function PageLayout({ children }: { children: ReactNode }) {
  return children;
}
