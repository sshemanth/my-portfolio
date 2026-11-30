import type { Metadata } from "next";
import { Redirect } from "@/components/ui/Redirect";

export const metadata: Metadata = { title: "Moved", robots: { index: false }, alternates: { canonical: "/" } };

export default function OldEngineeringIndex() {
  return <Redirect to="/#work" label="the work" />;
}
