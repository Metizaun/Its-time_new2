import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Exclusão de dados · Its Time CRM",
  description:
    "Como pedir a exclusão dos seus dados pessoais do Its Time CRM: quem pode pedir, como fazer o pedido, prazos, o que é excluído e como acompanhar.",
  alternates: { canonical: "/exclusao-de-dados" },
};

export default function DataDeletionPage() {
  return <LegalDocument document="deletion" />;
}
