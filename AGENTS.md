# AGENTS.md — Canonical Structural Contract

Humans and agents contributing publicly: start at [CONTRIBUTING.md](CONTRIBUTING.md). **This file is the normative schema** enforced by `tools/validate-skills.sh` — agents and CI must follow it exactly.

---

## 1. Repository tree

```text
ecosystem-skills/
  README.md                # public catalog with thumbnails
  LICENSE                  # Apache 2.0
  AGENTS.md                # this file — canonical structural contract
  CONTRIBUTING.md          # human contribution guide
  CLAUDE.md                # pointer to AGENTS.md
  assets/
    architecture.svg       # README architecture diagram
    skill-flow.svg         # README skill hand-off diagram
  cli/
    package.json           # @ecogenetic/ecosystem-cli (zero deps, Node 18+)
    bin/ecosystem.js       # CLI entry point
    src/
      commands.js          # command implementations
      mcp.js               # MCP JSON-RPC client
      config.js            # ~/.ecosystem/config.json (mode 600)
    README.md              # CLI usage
  skills/
    _template/             # starter template for new skills
      SKILL.md
    workbench-explore/
      SKILL.md
      thumbnails/
        light.webp
        dark.webp
      examples/
        explore-session.md
    ... (24 skills total)
  tools/
    validate-skills.sh     # structural validator — run before every commit
    generate-catalog.sh    # regenerate README catalog table
  meta-data/
    mcp-tool-map.json      # 115 MCP tools → skill grouping
    rest-api-map.json      # 194 REST paths → skill grouping
    connection-schema.json # JSON Schema for user connection config
    algorithm-catalog.json # extracted from MCP explain_algorithms
  .github/
    workflows/
      validate.yml         # CI: run validate-skills.sh on PR
```

Required files per skill: `SKILL.md`, `thumbnails/light.webp`, `thumbnails/dark.webp` — no exceptions.

## 2. Invariants (never break these)

1. **Every skill directory** under `skills/` must contain `SKILL.md` — no exceptions.
2. **Every `SKILL.md`** must have valid YAML frontmatter with `name`, `description`, `argument-hint`.
3. **Every skill** must have `thumbnails/light.webp` and `thumbnails/dark.webp`.
4. **Cross-references** in descriptions (`see <skill-name>`) must point to an existing skill directory.
5. **No placeholders**: `TODO`, `TBD`, `PLACEHOLDER`, `FIXME` in any file.
6. **Meta-data sync**: any change under `skills/` MUST update `meta-data/mcp-tool-map.json` and `meta-data/rest-api-map.json` in the same commit.
7. **Validate before commit**: `./tools/validate-skills.sh` must exit 0.

## 3. SKILL.md skeleton (all sections required)

```markdown
---
name: <skill-name>
description: "When the user wants <trigger phrases>. <What it does>. <What it produces>. For <related task>, see <related-skill>. Also /ecosystem:<skill-name>."
argument-hint: "<what the agent should ask for>"
---

# <Skill Title>

<One-paragraph summary of what this skill does and produces.>

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
   - Cloud: `https://<their-instance>.ecosystem.ai`
   - Local: `http://localhost:<port>`
2. **Credential** — either:
   - Public API key: `ewb_public_...`
   - Workbench JWT: paste from Workbench → Settings → API
3. **Installation path** (local only) — path to their ecosystem install.

Verify the connection:

```bash
curl -s -H "X-API-Key: $KEY" $BASE/public/v1/health
```

If health returns OK, proceed. If not, ask the user to check their install.

## <Main Runbook>

<Step-by-step instructions the agent follows. Each step: call MCP tool / make REST call / ask user / check result.>

## MCP Tools Used

- `tool_name` — what it does in this skill's context
- ...

## REST Endpoints Used

- `METHOD /path` — what it does
- ...

## Related Skills

- `<related-skill>` — when to use instead
- ...

## Troubleshooting

Common failures and fixes.
```

## 4. Naming

- Skill directory names: lowercase, hyphenated (e.g. `score-customer`, `campaign-generate`)
- Skill `name` in frontmatter: matches directory name exactly
- MCP tool names: exact as returned by the server (e.g. `score_customer`, `send_feedback`)
- REST endpoints: exact path as in OpenAPI spec

## 5. Skill groups

Groups are defined in the README catalog table. A skill belongs to exactly one group:

1. **Platform & Connection** (3 skills)
2. **Data & Ontology** (5 skills)
3. **Prediction & Scoring** (4 skills)
4. **Personality Models** (3 skills)
5. **Campaigns** (5 skills)
6. **Advanced ML & Validation** (4 skills)

## 6. MCP integration

Every skill that uses MCP tools must:

1. Initialize an MCP session: `POST /mcp` with `initialize`
2. Extract `Mcp-Session-Id` from response headers
3. Include `Mcp-Session-Id` header in subsequent calls
4. For mutating tools, pass `confirm: true` in arguments

## 7. REST integration

Every skill that uses REST endpoints must:

1. Use `X-API-Key` or `Authorization: Bearer` header
2. Base URL from user's server configuration
3. All paths under `/public/v1/`

## 8. Thumbnail specs

- Format: WebP
- Dimensions: 600×400
- Light variant: light background, dark text
- Dark variant: dark background, light text
- File names: `light.webp`, `dark.webp`

## 9. Validation

Run `./tools/validate-skills.sh` before every commit. It checks:

- Every skill has SKILL.md with valid frontmatter
- Every skill has thumbnails
- No placeholders
- Cross-references are valid
- Meta-data files are updated

CI runs this on every PR via `.github/workflows/validate.yml`.