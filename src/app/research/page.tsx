import type { Metadata } from "next";
import { Redirect } from "@/components/ui/Redirect";

export const metadata: Metadata = { title: "Moved", robots: { index: false }, alternates: { canonical: "/" } };

export default function OldResearchIndex() {
  return <Redirect to="/#research" label="research" />;
}
