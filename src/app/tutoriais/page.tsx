import type { Metadata } from "next";
import { ResourceIndexPage } from "@/components/ResourceIndexPage";

export const metadata: Metadata = {
  title: "Tutoriais do Its Time CRM · Its Time",
  description: "Guias práticos para configurar e usar o Its Time CRM: como conectar o WhatsApp oficial da Meta e boas práticas de atendimento, templates e janela de 24 horas.",
  alternates: { canonical: "/tutoriais" },
};

export default function TutorialsIndexPage() {
  return <ResourceIndexPage groupId="tutoriais" path="/tutoriais" kicker="PARA QUEM USA O CRM" />;
}
