# Contributing to ecosystem-skills

Contributions welcome! This guide explains how to add a new skill or fix an existing one.

## Quick start

1. Fork the repo
2. Create a branch: `git checkout -b add-my-skill`
3. Make your changes
4. Run validation: `./tools/validate-skills.sh`
5. Commit and push
6. Open a PR

## Adding a new skill

### 1. Create the skill directory

```bash
mkdir -p skills/my-skill/thumbnails
mkdir -p skills/my-skill/examples
```

### 2. Write SKILL.md

Copy the template from `skills/_template/SKILL.md` and fill in:

- **Frontmatter**: `name`, `description`, `argument-hint`
- **Connect section**: how to connect to the user's ecosystem instance
- **Main runbook**: step-by-step instructions
- **MCP Tools Used**: list the MCP tools this skill uses
- **REST Endpoints Used**: list the REST endpoints this skill uses
- **Related Skills**: cross-references to other skills
- **Troubleshooting**: common failures and fixes

### 3. Add thumbnails

Create two WebP images:

- `thumbnails/light.webp` (600×400, light background)
- `thumbnails/dark.webp` (600×400, dark background)

Use the ecosystem.Ai brand colors:
- Primary: `#00aeef` (cyan)
- Dark: `#0c0d0e` (near-black)
- Light: `#ffffff` (white)

### 4. Add examples (optional)

Create example sessions in `examples/` showing:

- What the user said
- What the agent did
- What the output was

### 5. Update meta-data

If your skill uses MCP tools or REST endpoints, update:

- `meta-data/mcp-tool-map.json`
- `meta-data/rest-api-map.json`

### 6. Validate

```bash
./tools/validate-skills.sh
```

Fix any errors before committing.

### 7. Commit and push

```bash
git add skills/my-skill/
git commit -m "Add my-skill"
git push origin add-my-skill
```

### 8. Open a PR

Open a pull request. CI will run validation automatically.

## Fixing an existing skill

1. Find the skill directory under `skills/`
2. Make your changes
3. Run validation
4. Commit and push
5. Open a PR

## Skill structure

Every skill must have:

```
skills/<skill-name>/
  SKILL.md
  thumbnails/
    light.webp
    dark.webp
  examples/          # optional
    <example>.md
```

## SKILL.md format

```markdown
---
name: <skill-name>
description: "When the user wants <trigger phrases>. <What it does>. <What it produces>. For <related task>, see <related-skill>. Also /ecosystem:<skill-name>."
argument-hint: "<what the agent should ask for>"
---

# <Skill Title>

<Summary>

## Connect

<How to connect>

## <Main Runbook>

<Step-by-step instructions>

## MCP Tools Used

- `tool_name` — purpose

## REST Endpoints Used

- `METHOD /path` — purpose

## Related Skills

- `<skill-name>` — when to use instead

## Troubleshooting

<Common failures and fixes>
```

## Validation rules

The validator checks:

1. Every skill directory has `SKILL.md`
2. Every `SKILL.md` has valid frontmatter (`name`, `description`, `argument-hint`)
3. Every skill has `thumbnails/light.webp` and `thumbnails/dark.webp`
4. Cross-references in descriptions point to existing skills
5. No `TODO`, `TBD`, `PLACEHOLDER`, `FIXME` in any file
6. Meta-data files are updated when skills change

## CLI tool

The ecosystem CLI lives in this repo under [`cli/`](cli/README.md) — a
zero-dependency Node.js package (`@ecogenetic/ecosystem-cli`). To contribute:

1. Read [cli/README.md](cli/README.md) for the command map and safety model
2. Keep commands thin: each maps to an MCP tool or REST endpoint, and any new
   write path must require an explicit `--confirm`
3. Skills that use the CLI should reference it in their runbook

## Questions?

Open an issue or reach out on the ecosystem.Ai community.