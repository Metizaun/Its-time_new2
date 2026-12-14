/** Schema.org JSON-LD shared by the pages. Facts here must be visible on the site itself. */
export const SITE_URL = "https://itstime.pro";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * A page that sets `openGraph` replaces the layout's whole object (Next merges metadata shallowly), so it loses the
 * site name, the locale and the share image from app/opengraph-image.tsx. Pages spread this in to keep them.
 */
export const openGraphDefaults = {
  siteName: "Its Time",
  locale: "pt_BR",
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Its Time" }],
};

export const organizationGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Its Time",
      alternateName: "Its Time CRM",
      // Registration, address and e-mail as printed in SiteFooter.
      legalName: "ITS TIME TECH LTDA",
      taxID: "68.427.775/0001-81",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Cristóvão Colombo, 2144, Sala 408, Andar 3",
        addressLocality: "Porto Alegre",
        addressRegion: "RS",
        postalCode: "90560-001",
        addressCountry: "BR",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "matheus@itstime.pro",
        availableLanguage: "pt-BR",
      },
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/brand/its-time-mark-transparent-clean.png`,
      },
      sameAs: ["https://www.instagram.com/itstime_pro/"],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "Its Time",
      inLanguage: "pt-BR",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

export const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "Its Time CRM",
  description:
    "Atendimento com IA, CRM e automações para conectar conversas, organizar sua operação e gerar novas oportunidades de negócio.",
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "CRM",
  operatingSystem: "Web",
  inLanguage: "pt-BR",
  releaseNotes: `${SITE_URL}/updates`,
  publisher: { "@id": ORGANIZATION_ID },
};

export type Crumb = { name: string; path?: string };

/** The last crumb is the current page and carries no link. */
export function breadcrumbList(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      ...(crumb.path !== undefined && { item: new URL(crumb.path, SITE_URL).toString() }),
    })),
  };
}

type TechArticleInput = {
  path: string;
  headline: string;
  description: string;
  /** The hub the page belongs to, for the breadcrumb (Documentação or Tutoriais). */
  section: Crumb & { path: string };
  /** Only a date the page shows to the reader. */
  dateModified?: string;
};

/** Documentation and tutorial pages: a TechArticle by the company plus its breadcrumb trail. */
export function techArticle({ path, headline, description, section, dateModified }: TechArticleInput) {
  const url = new URL(path, SITE_URL).toString();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline,
        description,
        url,
        mainEntityOfPage: url,
        inLanguage: "pt-BR",
        author: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        isPartOf: { "@id": WEBSITE_ID },
        // Same share image the page sends to social networks (app/opengraph-image.tsx).
        image: new URL("/opengraph-image", SITE_URL).toString(),
        ...(dateModified && { dateModified: isoDate(dateModified) }),
      },
      {
        ...breadcrumbList([{ name: "Início", path: "/" }, section, { name: headline }]),
        "@context": undefined,
      },
    ],
  };
}

/** FAQPage built from the same list the page renders, so the markup never says more than the visible FAQ. */
export function faqPage(path: string, faq: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${new URL(path, SITE_URL).toString()}#faq`,
    inLanguage: "pt-BR",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Dates in the content are plain days (2026-10-28); schema.org wants a time zone, so they are read as Brasília time. */
export function isoDate(day: string) {
  return day.includes("T") ? day : `${day}T00:00:00-03:00`;
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
