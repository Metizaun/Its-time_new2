import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Termos de Serviço · Its Time CRM",
  description:
    "Termos de Serviço do Its Time CRM: contratação e licença, uso aceitável, WhatsApp e integrações, proteção de dados, recursos automatizados e encerramento.",
  alternates: { canonical: "/termos-de-uso" },
};

export default function TermsPage() {
  return <LegalDocument document="terms" />;
}
