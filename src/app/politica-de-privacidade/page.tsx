import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Política de Privacidade · Its Time CRM",
  description:
    "Como a Its Time trata dados pessoais no CRM, no WhatsApp, Instagram, Messenger e na IA: dados tratados, bases legais, retenção, segurança e direitos do titular.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PrivacyPage() {
  return <LegalDocument document="privacy" />;
}
