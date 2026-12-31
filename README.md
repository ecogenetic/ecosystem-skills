# Ecosystem Skills for AI Agents

Skills that let your coding agent create and run projects on your ecosystem.ai installation. Your agent connects to your Workbench, deploys recommenders, builds governed campaigns, scores customers in real time, and runs experimentation — all through the [Agent Skills spec](https://agentskills.io).

Works with Claude Code, OpenAI Codex, Cursor, Windsurf, Gemini CLI, and any agent that supports the Agent Skills spec.

Built by [ecosystem.Ai](https://ecosystem.ai). Skills run against your own ecosystem.ai installation — local or cloud. You provide the server URL and credential; the agent does the rest.

## What are Skills?

Skills are markdown files that give an AI agent the knowledge and steps for one job. Add them to your project, and the agent sees when you ask for a task and follows the right skill.

Every skill connects to your ecosystem.ai Workbench instance. You provide your server URL and API key once; each skill uses them to create, configure, and run projects on your platform.

## How Skills Work Together

```
                         ┌──────────────────────────────────────────────┐
                         │   ecosystem-skills (this repo)              │
                         │   115 MCP tools · 194 REST paths           │
                         └──────────────────────┬───────────────────────┘
                                                │
                    ┌─────────────────────────────┼─────────────────────────────┐
                    │                             │                             │
              ┌─────┴─────┐                ┌──────┴──────┐              ┌──────┴──────┐
              │  MCP /mcp │                │ Public API  │              │  Workbench  │
              │ 115 tools │                │ /public/v1  │              │ me.eco.ai   │
              │ 7 resources│               │ 194 paths   │              │  operator UI │
              │ 7 prompts  │                │             │              │              │
              └─────┬─────┘                └──────┬──────┘              └──────┬──────┘
                    │                             │                             │
                    └─────────────────────────────┼─────────────────────────────┘
                                                  │
                    ┌─────────────────────────────┼─────────────────────────────┐
                    │                             │                             │
              ┌─────┴─────┐                ┌──────┴──────┐              ┌──────┴──────┐
              │ MongoDB   │                │ Pulse       │              │ Domain      │
              │ (data)    │                │ Responder   │              │ Catalog     │
              │ ecosystem │                │ (inference) │              │ (ontology)  │
              │ _meta     │                │             │              │             │
              └───────────┘                └─────────────┘              └─────────────┘
```

Skills hand work to each other:

```
algorithm-recommend → score-customer, batch-scoring
campaign-generate → campaign-manage, campaign-propose
ontology-manage → ontology-mappings → ontology-query
entity-crud → data-import → enrichment
```

## Available Skills

### Platform & Connection

| Skill | Description |
|-------|-------------|
| [workbench-explore](skills/workbench-explore/SKILL.md) | Connect, verify health, describe the instance, navigate surfaces |
| [api-discover](skills/api-discover/SKILL.md) | List all reachable API groups and scopes for the credential |
| [catalog-agents](skills/catalog-agents/SKILL.md) | List, select, switch, and explain catalog agents in an MCP session |

### Data & Ontology

| Skill | Description |
|-------|-------------|
| [entity-crud](skills/entity-crud/SKILL.md) | Create, read, update, delete entity documents across all collections |
| [data-import](skills/data-import/SKILL.md) | Import CSV/JSON into MongoDB collections; create databases, collections, indexes |
| [ontology-manage](skills/ontology-manage/SKILL.md) | Create, update, delete ontologies; generate from data sources; version and publish |
| [ontology-mappings](skills/ontology-mappings/SKILL.md) | Map ontology classes to Mongo/Trino fields; suggest matches; validate |
| [ontology-query](skills/ontology-query/SKILL.md) | Answer business questions in natural language grounded in ontology mappings |

### Prediction & Scoring

| Skill | Description |
|-------|-------------|
| [algorithm-recommend](skills/algorithm-recommend/SKILL.md) | Pick the right behavioral AI approach for a goal; explain the catalog |
| [score-customer](skills/score-customer/SKILL.md) | Score one customer on a deployment; close the loop with feedback |
| [batch-scoring](skills/batch-scoring/SKILL.md) | Score many customers in a background job; monitor progress |
| [enrichment](skills/enrichment/SKILL.md) | Enrich customer data with dates, MCC codes, personality drift |

### Personality Models

| Skill | Description |
|-------|-------------|
| [spend-personality](skills/spend-personality/SKILL.md) | Configure and run Spend Personality pipelines; compute drift |
| [money-personality](skills/money-personality/SKILL.md) | Run Money Personality processing; six archetypes |
| [interaction-personality](skills/interaction-personality/SKILL.md) | Configure Interaction Personality; ingest and flush events |

### Campaigns

| Skill | Description |
|-------|-------------|
| [campaign-generate](skills/campaign-generate/SKILL.md) | Conversational multi-turn campaign creation; analyze → review → execute |
| [campaign-manage](skills/campaign-manage/SKILL.md) | List, inspect, monitor campaigns; check readiness and approvals |
| [campaign-propose](skills/campaign-propose/SKILL.md) | Draft parameter updates, launch proposals, stop proposals for human approval |
| [outreach-build](skills/outreach-build/SKILL.md) | Build email outreach campaigns from templates; configure, approve, run |
| [campaign-channels](skills/campaign-channels/SKILL.md) | Manage delivery channels (email, WhatsApp, SMS, push, webhook, CSV) |

### Advanced ML & Validation

| Skill | Description |
|-------|-------------|
| [two-tower](skills/two-tower/SKILL.md) | Configure, train, test, and export Two-Tower recommender models |
| [lora](skills/lora/SKILL.md) | Configure, train, test LoRA models; generate Python/notebooks |
| [network-selector](skills/network-selector/SKILL.md) | Full lifecycle: plan, validate, save, assign, test, diagnose network selectors |
| [runtime-testing](skills/runtime-testing/SKILL.md) | Build test suites, create plans, run closed-loop tests, compare results |

## Getting Started

1. **Install ecosystem.ai** (local or cloud)
2. **Add skills to your agent**
   ```bash
   # For Claude Code
   claude skill add ecosystem-skills/workbench-explore
   
   # For other agents, copy the skill directory to your project
   cp -r ecosystem-skills/skills/workbench-explore .claude/skills/
   ```
3. **Provide your server URL and credential**
   - Server URL: `https://your-instance.ecosystem.ai` or `http://localhost:8080`
   - Credential: `ewb_public_...` (API key) or JWT from Workbench
4. **Ask your agent to do something**
   ```
   > Connect to my ecosystem instance and explore what's available
   > Recommend an algorithm for credit card offers
   > Score customer 12345 on the bank_recommender deployment
   ```

## CLI Tool

The ecosystem CLI provides a command-line interface for common operations:

```bash
# Install
npm install -g @ecogenetic/ecosystem-cli

# Connect to your instance
ecosystem connect --url https://your-instance.ecosystem.ai --key ewb_public_...

# List deployments
ecosystem deployments list

# Score a customer
ecosystem score --deployment bank_recommender --customer 12345

# Generate a campaign
ecosystem generate campaign --template recommender
```

## Contributing

Contributions welcome! Have a skill to add or a fix for one? [Open a PR](CONTRIBUTING.md).

## License

Apache 2.0 — see [LICENSE](LICENSE).

## About ecosystem.Ai

ecosystem.Ai is a low-code environment that combines AI and behavioral science to select campaigns, products, messages, and offers for customers in real time. Use default Dynamic Recommenders, or build your own with the full platform.

- **Website:** https://ecosystem.ai
- **Docs:** https://developer.ecosystem.ai
- **Demo:** https://me.ecosystem.ai