# Skills de SEO, auditoria e marketing

## O que esta configurado

| Plugin | Marketplace | Versao validada | Skills |
|---|---|---|---|
| `claude-seo` | `AgriciDaniel/claude-seo` | 2.7.1 (b209a09) | 29 skills + 20 agentes, comando `/seo ...` |
| `squirrelscan` | `squirrelscan/skills` | 2.5.3 (b0a6a59) | 13 skills; CLI `squirrel` 0.0.191 |
| `marketing-skills` | `coreyhaines31/marketingskills` | 2.14.31 (7f27586) | 53 skills |
| `seo-skills` | `seranking/seo-skills` | 2.11.6 (a681ed5) | 32 skills (dados via SE Ranking MCP, pago/OAuth) |

Habilitados em **dois niveis**:
- Usuario: `~/.claude/settings.json` -> valem em qualquer projeto novo de cliente.
- Projeto: `.claude/settings.json` deste repo -> quem clonar o repo recebe o mesmo.

## Ativacao (uma vez por maquina)
Ao abrir o Claude Code, aceite a instalacao dos marketplaces/plugins quando solicitado. Se nao aparecer:

```
/plugin marketplace add AgriciDaniel/claude-seo
/plugin install claude-seo@agricidaniel-claude-seo
/plugin marketplace add squirrelscan/skills
/plugin install squirrelscan@squirrelscan
/plugin marketplace add coreyhaines31/marketingskills
/plugin install marketing-skills@marketingskills
/plugin marketplace add seranking/seo-skills
/plugin install seo-skills@seranking
/seo setup
```

`/seo setup` cria o runtime Python isolado + Chromium do claude-seo. `/seo doctor` verifica.

## CLI squirrel
Instalado em `%LOCALAPPDATA%\squirrel\bin\squirrel.exe`; telemetria desativada. Para usar de qualquer terminal/projeto:

```powershell
[Environment]::SetEnvironmentVariable('Path', [Environment]::GetEnvironmentVariable('Path','User') + ';' + "$env:LOCALAPPDATA\squirrel\bin", 'User')
```

Uso: `squirrel audit https://dominio --format llm`, `squirrel report`, `squirrel self doctor`.

## Novo projeto de cliente
1. Skills ja ficam disponiveis (config de usuario). Confirme com `/plugin`.
2. Copie o bloco `BEGIN:seo-skills-rules ... END:seo-skills-rules` do `AGENTS.md` para o `AGENTS.md` do novo projeto (e crie `CLAUDE.md` com `@AGENTS.md`).
3. Opcional: copie `.claude/settings.json` para que o repo do cliente declare os mesmos plugins.

## Pendencias / integracoes nao configuradas (exigem sua autorizacao)
- SE Ranking MCP (`https://api.seranking.com/mcp`, OAuth, trial 14 dias) e squirrelscan MCP/cloud (login, creditos): vem declarados pelos plugins mas ficam inativos sem autenticacao.
- Extensoes opcionais do claude-seo (DataForSEO, Ahrefs, Firecrawl, Google Search Console/GA4/PageSpeed via credenciais): nao configuradas.
- Hooks do claude-seo rodam em Read/Write/Edit/Grep/Glob via Node + Python; requerem `/seo setup`.
