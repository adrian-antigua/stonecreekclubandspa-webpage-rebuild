import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { cookiePolicy } from "@/content/legal";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: cookiePolicy.summary,
  alternates: { canonical: "/cookies" },
};

export default function Page() {
  return <LegalPage doc={cookiePolicy} path="/cookies" />;
}
