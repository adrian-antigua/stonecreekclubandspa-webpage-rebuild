import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { termsOfUse } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: termsOfUse.summary,
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage doc={termsOfUse} path="/terms" />;
}
