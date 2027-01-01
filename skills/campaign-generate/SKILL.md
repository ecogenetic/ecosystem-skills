---
name: campaign-generate
description: "When the user wants to create a campaign conversationally, generate a campaign from a template, or analyze a campaign generation plan: conversational multi-turn campaign creation. For managing existing campaigns, see campaign-manage. For proposing campaign updates, see campaign-propose. Also /ecosystem:campaign-generate."
argument-hint: "[goal description] [template: recommender|messaging|nudging|credit|personality_send_time]"
---

# Campaign Generate

Conversational multi-turn campaign creation. Analyze, review, and execute campaign generation plans. This skill handles the full campaign generation workflow.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## Generate Protocol

The platform uses a three-step generation protocol:

1. **check_generate_intent** — detect what kind of thing to generate
2. **analyze_generate** — build a reviewable plan with clarifying questions
3. **execute_generate** — persist the plan (requires `confirm=true`)

**Protocol rules:**
- Never skip intent detection
- Never execute while clarifying questions remain unanswered
- Always ask for missing database/collection confirmation before execute
- Generate is conversational and multi-turn

## Check Generate Intent

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "check_generate_intent",
    "arguments": {
      "prompt": "Create a campaign to recommend credit cards to customers"
    }
  }
}
```

This detects the kind (campaign, project, network selector, enrichment) and returns clarifying questions if needed.

## Analyze Generate

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "analyze_generate",
    "arguments": {
      "prompt": "Create a campaign to recommend credit cards to customers",
      "database": "banking",
      "collection": "customers"
    }
  }
}
```

This builds a reviewable plan with clarifying questions.

## Execute Generate

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "execute_generate",
    "arguments": {
      "kind": "campaign",
      "plan": { "...": "the plan object returned by analyze_generate" },
      "confirm": true
    }
  }
}
```

`plan` is the plan **object** returned by `analyze_generate`, not a plan id string. Pass `kind` from the analyze result. The call persists the reviewed plan and may return a background job id; poll it with `GET /public/v1/jobs/{job_id}`. Show the plan to the user and get a yes before sending `confirm: true`. The CLI does the same: `ecosystem generate campaign --prompt "..."` prints the plan, and only `--confirm` executes it.

## Generate Solution Template

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "generate_solution_template",
    "arguments": {
      "template_id": "recommender"
    }
  }
}
```

`generate_solution_template` creates a **project**, not a campaign. Omit `template_id` to list templates. Creating a project needs `confirm: true` plus the user's yes.

Templates:
- `credit` — Score applications and the book offline
- `credit_priced_offer` — Score an application, then recommend a product with price and term
- `messaging` — Choose which copy to send
- `nudging` — Choose a small prompt and learn which one the customer acts on
- `personality_send_time` — Learn which message personality and weekday/slot each person type responds to
- `recommender` — Choose the next product for a customer

## Generate Project Setup Notebook

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "generate_project_setup_notebook",
    "arguments": {
      "project_id": "my_project",
      "confirm": true
    }
  }
}
```

This snapshots a project into a setup notebook.

## Campaign Generation (Conversational)

### Start a Generation Thread

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "campaign_generation_start",
    "arguments": {
      "mode": "net_new",
      "initial_prompt": "Create a campaign to recommend credit cards"
    }
  }
}
```

### Continue a Generation Thread

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "campaign_generation_continue",
    "arguments": {
      "thread_id": "thread_id",
      "message": "Use the banking database"
    }
  }
}
```

### Get Draft

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "campaign_generation_get_draft",
    "arguments": {
      "draft_id": "draft_id"
    }
  }
}
```

### Get Proposal

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "campaign_generation_proposal",
    "arguments": {
      "draft_id": "draft_id"
    }
  }
}
```

This returns the Visual Diff / Proposal Summary for a generation draft (human confirms in UI).

## MCP Tools Used

- `check_generate_intent` — detect generation kind
- `analyze_generate` — build reviewable plan
- `execute_generate` — persist plan (requires `confirm: true`)
- `generate_solution_template` — generate from template
- `generate_project_setup_notebook` — snapshot project (requires `confirm: true`)
- `campaign_generation_start` — start conversational thread
- `campaign_generation_continue` — continue thread
- `campaign_generation_get_draft` — get draft
- `campaign_generation_proposal` — get proposal

## REST Endpoints Used

- `POST /public/v1/campaigns/_generate/analyze` — analyze
- `POST /public/v1/campaigns/_generate/execute` — execute
- `POST /public/v1/campaigns/_generate/jobs` — create execute job

## Related Skills

- `campaign-manage` — for managing existing campaigns
- `campaign-propose` — for proposing campaign updates
- `campaign-channels` — for managing delivery channels

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Never execute a generate plan the user has not reviewed.** Stop while clarifying questions are open.

## Troubleshooting

**Generation fails:**
- Verify the prompt is clear
- Check that the database and collection exist
- Ensure the credential has permissions

**Clarifying questions not answered:**
- Provide missing information (database, collection, etc.)
- Do not execute until all questions are answered
- Review the plan before executing

**Cannot execute:**
- Verify the plan is reviewed
- Ensure `confirm: true` is set
- Check that the credential has write permissions