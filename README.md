# Ecosystem Skills for AI Agents

Skills that let your coding agent create and run projects on your ecosystem.ai installation. Your agent connects to your Workbench, deploys recommenders, builds governed campaigns, scores customers in real time, and runs experimentation — all through the [Agent Skills spec](https://agentskills.io).

Works with Claude Code, OpenAI Codex, Cursor, Windsurf, Gemini CLI, and any agent that supports the Agent Skills spec.

Built by [ecosystem.Ai](https://ecosystem.ai). Skills run against your own ecosystem.ai installation — local or cloud. You provide the server URL and credential; the agent does the rest.

## What are Skills?

Skills are markdown files that give an AI agent the knowledge and steps for one job. Add them to your project, and the agent sees when you ask for a task and follows the right skill.

Every skill connects to your ecosystem.ai Workbench instance. You provide your server URL and API key once; each skill uses them to create, configure, and run projects on your platform.

## How Skills Work Together

```mermaid
flowchart TB
    subgraph skills["🧩 ecosystem-skills (this repo)"]
        S["24 agent skills · 115 MCP tools · 194 REST paths"]
    end

    subgraph interfaces["Interfaces — one credential, one session"]
        MCP["MCP /mcp<br/>115 tools · 7 resources · 7 prompts"]
        API["Public API /public/v1<br/>194 paths"]
        WB["Workbench UI<br/>me.ecosystem.ai · operator surface"]
    end

    subgraph backend["Your ecosystem.ai installation"]
        DB[("MongoDB<br/>ecosystem_meta · master")]
        RT["Pulse Responder<br/>sub-50ms inference"]
        DC["Domain Catalog<br/>ontologies · industries"]
    end

    S --> MCP
    S --> API
    S --> WB
    MCP --> DB
    MCP --> RT
    API --> DB
    API --> RT
    WB --> DB
    RT --> DC

    style skills fill:#0c0d0e,stroke:#00aeef,color:#fff
    style MCP fill:#00aeef,stroke:#00aeef,color:#fff
    style API fill:#00aeef,stroke:#00aeef,color:#fff
    style WB fill:#00aeef,stroke:#00aeef,color:#fff
    style DB fill:#1a1d24,stroke:#00aeef,color:#fff
    style RT fill:#1a1d24,stroke:#00aeef,color:#fff
    style DC fill:#1a1d24,stroke:#00aeef,color:#fff
```

Skills hand work to each other:

```mermaid
flowchart LR
    AR[algorithm-recommend] --> SC[score-customer]
    AR --> BS[batch-scoring]
    CG[campaign-generate] --> CM[campaign-manage]
    CM --> CP[campaign-propose]
    OM[ontology-manage] --> OMP[ontology-mappings]
    OMP --> OQ[ontology-query]
    EC[entity-crud] --> DI[data-import]
    DI --> EN[enrichment]
    EN --> SC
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

## Example Workflows

### Example 1: Generate a project that recommends offers, nudges a user, and applies personalized messages

Ask your agent:

```
> Generate a project from the recommender template that recommends offers,
> nudges the customer with a prompt, and personalizes the message
```

The agent follows the generate protocol — `check_generate_intent` → `analyze_generate` → review → `execute_generate`:

```mermaid
flowchart LR
    A["1. check_generate_intent<br/>kind: project"] --> B["2. analyze_generate<br/>build plan"]
    B --> C{"3. clarifying<br/>questions?"}
    C -- yes --> D["Agent asks:<br/>database? collection?<br/>recommender per surface?"]
    D --> B
    C -- no --> E["4. execute_generate<br/>confirm=true"]
    E --> F["Project created with<br/>deployments + options stores"]
```

What the agent produces — a project with three deployments working together:

| Deployment | Template | Algorithm | What it does |
|------------|----------|-----------|--------------|
| `offer_recommender` | `recommender` | Ecosystem Rewards | Chooses the next product for the customer and learns from accept/reject |
| `nudge_prompt` | `nudging` | Epsilon-Greedy | Chooses a small prompt (e.g. "Check your balance") and learns which one the customer acts on |
| `personalized_message` | `messaging` + `personality_send_time` | Ecosystem Rewards | Chooses which copy to send and which personality × weekday/slot each person type responds to |

Each deployment gets its own customer lookup, offers, and options store in MongoDB (e.g. `myproject.offer_recommender_customers`, `myproject.offer_recommender_options`), and the agent closes the loop with `send_feedback` as customers accept or reject.

### Example 2: Campaign that reads a customer database and sends messages based on the recommender

Ask your agent:

```
> Build a campaign that reads from the customers database and my_collection,
> scores each customer on my_recommender, and sends the winning message
> by email
```

The agent walks the campaign generation path:

```mermaid
flowchart LR
    A["1. check_generate_intent<br/>kind: campaign"] --> B["2. analyze_generate<br/>audience + fields"]
    B --> C{"3. confirm<br/>database &<br/>collection"}
    C -- "customers / my_collection" --> D["4. Bind recommenders<br/>ingress: my_recommender"]
    D --> E["5. compose message<br/>template + variables"]
    E --> F["6. select channel<br/>email"]
    F --> G["7. execute_generate<br/>confirm=true"]
    G --> H["Campaign in review →<br/>Gate 1 technical →<br/>Gate 2 business →<br/>launch"]
```

What the campaign does, per customer in the audience:

1. **Extract** — reads the customer from `customers.my_collection` (with opt-out exclusions applied)
2. **Score** — calls `my_recommender` to rank offers for that customer in real time
3. **Compose** — renders the message template with the customer's name, the winning offer, and the recommend reason
4. **Dispatch** — sends by email through the governed channel
5. **Learn** — writes the response back so the next score improves

The campaign then goes through the two-level approval path (Gate 1 technical readiness → Gate 2 business sign-off, proposer ≠ reviewer) before anything reaches a customer. After launch, the agent monitors it with `campaign_results` and proposes changes with `campaign_propose_update` — never sends anything itself.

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