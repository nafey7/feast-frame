import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PartnerHero } from "@/components/sections/partner/partner-hero";
import { PartnerBenefits } from "@/components/sections/partner/partner-benefits";
import { PartnerSteps } from "@/components/sections/partner/partner-steps";
import { PartnerFAQ } from "@/components/sections/partner/partner-faq";
import { PartnerCTA } from "@/components/sections/partner/partner-cta";

export const metadata: Metadata = {
  title: "Partner with us | FeastFrame",
  description:
    "List your restaurant on FeastFrame, showcase every dish with real photos, and reach diners who decide with their eyes. Free to join, no commission.",
};

export default function PartnerPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <PartnerHero />
      <PartnerBenefits />
      <PartnerSteps />
      <PartnerFAQ />
      <PartnerCTA />
      <Footer />
    </main>
  );
}
