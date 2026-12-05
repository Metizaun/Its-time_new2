import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Novidades de novembro no Its Time CRM · Its Time",
  description:
    "Novidades do Its Time CRM: novo visual e Dashboard, guias da Nya, Chat mais fácil de acompanhar, Agenda por unidade, mais contexto no Pipeline e IA no site.",
  alternates: { canonical: "/updates" },
};

export default function UpdatesLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
