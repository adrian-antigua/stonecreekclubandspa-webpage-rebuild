import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { accessibilityStatement } from "@/content/legal";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: accessibilityStatement.summary,
  alternates: { canonical: "/accessibility" },
};

export default function Page() {
  return <LegalPage doc={accessibilityStatement} path="/accessibility" />;
}
