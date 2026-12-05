<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes: APIs, conventions, and file structure may all differ from older Next.js versions. Read the relevant guide in `node_modules/next/dist/docs/` before writing code that depends on framework behavior. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:seo-skills-rules -->
# SEO, performance e marketing: skills do projeto

Plugins (namespaced, sem conflito de nomes): `claude-seo`, `squirrelscan`, `marketing-skills`, `seo-skills` (SE Ranking). Detalhes, comandos e pendencias: `docs/seo-skills-setup.md`.

## Regra inviolavel
Toda implementacao PRESERVA identidade visual, design, animacoes e experiencia do usuario. Skills de SEO/CRO so alteram metadados, schema, conteudo textual, estrutura semantica, links e performance sem mudar o visual. Mudanca visivel, de layout ou de animacao exige aprovacao previa do usuario. Nunca aplicar "fixes" automaticos que removam animacoes, trocam fontes/cores ou reordenam secoes.

## Quando acionar cada skill
| Situacao | Skill |
|---|---|
| Auditoria completa de SEO (tecnico, conteudo, schema, GEO) | `claude-seo` -> `/seo audit <url>` |
| Loop auditar -> corrigir no codigo -> reauditar; gate de qualidade pre-deploy | `squirrelscan:audit-website`, `squirrelscan:website-ci-gate`, `squirrelscan:launch-checklist` |
| Core Web Vitals / performance | `/seo technical`, `squirrelscan:performance-audit` |
| Indexacao, rastreabilidade, sitemap, robots, links quebrados | `/seo sitemap`, `squirrelscan:seo-audit`, `squirrelscan:broken-link-checker` |
| Schema.org / dados estruturados | `/seo schema`, `squirrelscan:structured-data-audit`, `marketing-skills:schema` |
| GEO / AEO / busca com IA, llms.txt | `/seo geo`, `marketing-skills:ai-seo`, `squirrelscan:agent-experience-audit` |
| SEO local (clinicas, oticas) | `/seo local`, `/seo maps` |
| E-commerce | `/seo ecommerce` |
| Palavras-chave, clusters, concorrentes | `/seo cluster`, `/seo competitor-pages`, `marketing-skills:competitor-profiling`, `marketing-skills:content-strategy`; `seo-skills:*` (exige conta SE Ranking) |
| Arquitetura da informacao, paginas programaticas | `marketing-skills:site-architecture`, `marketing-skills:programmatic-seo` |
| Copy e conversao | `marketing-skills:copywriting`, `copy-editing`, `cro`, `popups`, `signup` |
| Acessibilidade e seguranca | `squirrelscan:accessibility-audit`, `security-audit`, `security-headers` |

Nomes repetidos entre plugins (`seo-audit`, `seo-page`, `seo-schema`...) devem ser sempre chamados com o prefixo do plugin (`claude-seo:...`, `seo-skills:...`).

## Fluxo
1. Desenvolvimento: antes de criar/alterar pagina, consultar a skill de schema/on-page/copy pertinente.
2. Revisao: rodar `squirrel audit <url> --format llm` e/ou `/seo page <url>`.
3. Pos-deploy: reauditar e comparar (`/seo drift compare`, `squirrel report --diff`).
4. Servicos pagos (SE Ranking, DataForSEO, squirrel cloud) e credenciais: somente com autorizacao explicita do usuario.
<!-- END:seo-skills-rules -->
