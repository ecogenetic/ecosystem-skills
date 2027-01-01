---
name: algorithm-recommend
description: "When the user wants to pick the right behavioral AI approach for a goal, explain the algorithm catalog, or understand convergence and tuning: recommend algorithms and explain the full catalog. For scoring a customer, see score-customer. For batch scoring, see batch-scoring. Also /ecosystem:algorithm-recommend."
argument-hint: "[goal description] [industry] [constraints]"
---

# Algorithm Recommend

Pick the right behavioral AI approach for a goal, explain the full algorithm catalog, and understand convergence, tuning, and runtime concepts.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## Recommend an Algorithm

### 1. State Your Goal

The tool asks for catalog size and offer-history coverage before naming an algorithm, so gather them first. `catalog_size` is the number of presentable offers (for example `"40"`). `offer_history_coverage` is the share of offers with presentations, from 0 to 1. `industry` is `generic`, `bank`, `telco`, `gambling` or another industry name.

Call the MCP tool `recommend_algorithm` with a natural-language goal:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "recommend_algorithm",
    "arguments": {
      "goal": "Recommend credit card offers to customers in a banking app",
      "industry": "bank",
      "primary_concern": "rich_features",
      "data_maturity": "mature",
      "has_cooccurrence": true,
      "catalog_size": "40",
      "offer_history_coverage": 0.8,
      "has_taxonomy": true,
      "has_offer_text": true
    }
  }
}
```

### 2. Understand the Recommendation

The tool returns:

- Recommended algorithm label (display name)
- Config snippet IDs for deployment
- Why this algorithm fits the goal
- Industry examples

### 3. Explain the Full Catalog

If the user wants to understand all available approaches, call `explain_algorithms`:

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "explain_algorithms",
    "arguments": { "topic": "list all" }
  }
}
```

This returns:

- Dynamic Engagement algorithms (13+)
- When to use each
- Config IDs
- Industry examples
- Convergence and tuning notes

## Algorithm Categories

### Dynamic Engagement Algorithms

These learn online from scoring + feedback:

- **Ecosystem Rewards Algorithm** (`binaryThompson`) — Default for binary accept/reject; cold start with Beta(1,1) prior
- **Epsilon-Greedy Algorithm** (`epsilonGreedy`) — Simple experiments; transparent ε% random rule
- **Bayesian Probabilistic Algorithm** (`naiveBayes`) — Rich discrete context; accuracy over exploration
- **Human Behavioral Algorithm · Risk Aversion** — For costly decisions
- **Human Behavioral Algorithm · Loss Aversion** — For wrong increases being costly
- **Ecosystem Rewards Algorithm · Coverage Aware** — For catalog fairness
- **QLearning** — For sequential state-dependent journeys
- **Network Analysis Algorithm** — PageRank / co-occurrence within one deployment

### Static Scoring Algorithms

These are fixed models:

- **H2O MOJO** — Traditional ML scoring (credit, churn, etc.)
- **API Model** — External model via API

### Advanced Recommenders

- **Two-Tower** — Dual-encoder recommendations with H2O frames
- **LoRA** — Nomic embeddings with low-rank residual for catalog retrieval

## Convergence & Tuning

Call `explain_convergence` to understand:

- Why scores converge or stall
- How priors influence ranking
- Which levers to change

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "explain_convergence",
    "arguments": { "topic": "why is my score not changing" }
  }
}
```

## Runtime Concepts

Call `explain_runtime` to understand:

- Scoring pipeline
- Pre-score / post-score / reward
- Dynamic vs Static vs Two-Tower design
- How to review performance

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "explain_runtime",
    "arguments": { "topic": "how does the closed loop work" }
  }
}
```

## MCP Tools Used

- `recommend_algorithm` — pick the right approach for a goal
- `explain_algorithms` — explain or list the full catalog
- `explain_convergence` — diagnose convergence issues
- `explain_runtime` — explain runtime concepts

## REST Endpoints Used

- `GET /public/v1/health` — verify connection
- `GET /v1/models` — list available models (OpenAI-compatible; also served at `/models`)

## MCP Resources

- `ecosystem://algorithms` — algorithm catalog with display labels and config IDs
- `ecosystem://runtime/closed-loop` — how scoring learns

## Related Skills

- `score-customer` — for scoring a customer on a deployment
- `batch-scoring` — for scoring many customers
- `runtime-testing` — for testing runtime behavior

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.

## Troubleshooting

**Algorithm recommendation doesn't fit:**
- Provide more context (industry, data maturity, catalog size)
- Ask for alternatives with different constraints
- Explain the full catalog to understand all options

**Convergence issues:**
- Check that feedback is being sent (`send_feedback`)
- Verify the deployment is running
- Review prior settings and tuning parameters

**Cannot find certain algorithms:**
- Use `explain_algorithms` with `topic: "list all"`
- Check the MCP resource `ecosystem://algorithms`
- Verify the instance has the necessary modules installed