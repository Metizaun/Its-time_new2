import { FullSite } from "@/components/FullSite";
import { MaintenancePage } from "@/components/MaintenancePage";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd, softwareApplication } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "IA de atendimento e CRM no WhatsApp para clínicas e óticas | Its Time",
  description:
    "A IA da Its Time atende no WhatsApp, Instagram e site a qualquer hora, marca horários, retoma orçamentos e passa para a equipe com o histórico no CRM.",
  alternates: { canonical: "/" },
};

// SHOW_FULL_SITE é lido na hora do build (esta rota é estática), então é uma chave de build, não de runtime.
// Local/preview: defina SHOW_FULL_SITE=true em .env.local para ver o site completo.
// Produção: sem a flag, a página de manutenção é exibida; para publicar o site completo, faça o build da imagem
// com --build-arg SHOW_FULL_SITE=true (os arquivos .env* não entram na imagem, ver .dockerignore).
export default function Home() {
  return (
    <>
      <JsonLd data={softwareApplication} />
      {process.env.SHOW_FULL_SITE === "true" ? <FullSite /> : <MaintenancePage />}
      <SiteFooter />
    </>
  );
}
