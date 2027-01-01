---
name: runtime-testing
description: "When the user wants to build test suites, create plans, run closed-loop tests, or compare results: runtime testing for business, finance, drift, and convergence. For network selector testing, see network-selector. For algorithm selection, see algorithm-recommend. Also /ecosystem:runtime-testing."
argument-hint: "[operation: list|plan|run|compare] [suite_name]"
---

# Runtime Testing

Build test suites, create plans, run closed-loop tests, compare results. This skill handles runtime testing for business, finance, drift, and convergence against isolated runtimes.

## Connect

Before anything else, ask the user for:

1. **Server URL** — where their ecosystem Workbench runs.
2. **Credential** — API key or JWT.

Verify the connection with `GET /public/v1/health`.

## List Runtime Testing Suites

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "list_runtime_testing_suites",
    "arguments": {}
  }
}
```

This lists project-owned Runtime Testing suites.

## Get Runtime Testing Suite

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "get_runtime_testing_suite",
    "arguments": { "suite_id": "suite_id" }
  }
}
```

This loads a Runtime Testing suite and current plan.

## Analyze Runtime Testing

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "analyze_runtime_testing",
    "arguments": { "suite_id": "suite_id" }
  }
}
```

This builds a condition inventory and synthetic cases (read-only).

## Plan Runtime Testing

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "tools/call",
  "params": {
    "name": "plan_runtime_testing",
    "arguments": {
      "suite_id": "suite_id",
      "notes": "Plan from analyze_runtime_testing",
      "confirm": true
    }
  }
}
```

This creates or accepts a Runtime Testing plan. There is no `plan` argument. Pass `suite_id` for an existing suite, or `project_id` and `name` to create a suite with its plan. Optional `notes`.

## Start Runtime Testing Run

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "tools/call",
  "params": {
    "name": "start_runtime_testing_run",
    "arguments": {
      "suite_id": "suite_id",
      "confirm": true
    }
  }
}
```

This starts an isolated closed-loop Runtime Testing run.

## List Runtime Testing Runs

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 6,
  "method": "tools/call",
  "params": {
    "name": "list_runtime_testing_runs",
    "arguments": { "suite_id": "suite_id" }
  }
}
```

This lists Runtime Testing runs and compact results for a suite.

## Get Runtime Testing Run

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 7,
  "method": "tools/call",
  "params": {
    "name": "get_runtime_testing_run",
    "arguments": { "run_id": "run_id" }
  }
}
```

This gets compact Runtime Testing run status, measurements, and results.

## Cancel Runtime Testing Run

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 8,
  "method": "tools/call",
  "params": {
    "name": "cancel_runtime_testing_run",
    "arguments": {
      "run_id": "run_id",
      "confirm": true
    }
  }
}
```

This cancels an in-flight Runtime Testing run.

## Close Runtime Testing Run

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 9,
  "method": "tools/call",
  "params": {
    "name": "close_runtime_testing_run",
    "arguments": {
      "run_id": "run_id",
      "closure": "accepted",
      "rationale": "All checks passed",
      "confirm": true
    }
  }
}
```

This closes a completed run with a review status. The argument is `closure` (default `accepted`), with an optional `rationale`; there is no `status` argument.

## Compare Runtime Testing Runs

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 10,
  "method": "tools/call",
  "params": {
    "name": "compare_runtime_testing_runs",
    "arguments": {
      "baseline_run_id": "baseline_run_id",
      "candidate_run_id": "candidate_run_id"
    }
  }
}
```

This compares two Runtime Testing runs when compatibility hashes match.

## Get Runtime Testing Artifact

```javascript
// MCP call
{
  "jsonrpc": "2.0",
  "id": 11,
  "method": "tools/call",
  "params": {
    "name": "get_runtime_testing_artifact",
    "arguments": {
      "artifact_id": "artifact_id"
    }
  }
}
```

This returns Runtime Testing notebook or report artifact metadata. It takes `artifact_id`, not a run id; artifact ids are listed on the run returned by `get_runtime_testing_run`.

## Delete Runtime Testing Suite

Load the suite with `get_runtime_testing_suite`, show its name and runs to the user, and delete only after an explicit yes.

```javascript
// MCP call (requires confirm=true)
{
  "jsonrpc": "2.0",
  "id": 12,
  "method": "tools/call",
  "params": {
    "name": "delete_runtime_testing_suite",
    "arguments": {
      "suite_id": "suite_id",
      "confirm": true
    }
  }
}
```

## MCP Tools Used

- `list_runtime_testing_suites` — list suites
- `get_runtime_testing_suite` — get suite
- `analyze_runtime_testing` — analyze (read-only)
- `plan_runtime_testing` — create plan (requires `confirm: true`)
- `start_runtime_testing_run` — start run (requires `confirm: true`)
- `list_runtime_testing_runs` — list runs
- `get_runtime_testing_run` — get run
- `cancel_runtime_testing_run` — cancel run (requires `confirm: true`)
- `close_runtime_testing_run` — close run (requires `confirm: true`)
- `compare_runtime_testing_runs` — compare runs
- `get_runtime_testing_artifact` — get artifact
- `delete_runtime_testing_suite` — delete suite (requires `confirm: true`)

## Related Skills

- `network-selector` — for network selector testing
- `algorithm-recommend` — for algorithm selection
- `campaign-manage` — for campaign management

## Rules

- **Credentials stay private.** Read the key from the environment (for example `$ECOSYSTEM_API_KEY`) or the CLI config. Never print, log or paste a key or JWT into chat, files or commands.
- **Confirm before any write.** Create, update, delete, import, train, process, run and deploy calls change the instance. Show the user what will change and get a yes in this conversation before sending `confirm: true` (MCP) or a mutating REST call.
- **Deletes and production actions need an explicit yes** that names the record, job or campaign.
- **Runs execute against a runtime.** Start a run only after the user agrees, and keep `include_live_execution` in mind: it defaults to true.

## Troubleshooting

**Suite not found:**
- Verify the suite_id is correct
- Check that the suite exists
- Ensure the credential has permissions

**Run fails:**
- Verify the runtime is running
- Check that the plan is valid
- Ensure the credential has permissions

**Comparison fails:**
- Verify both runs are completed
- Check that compatibility hashes match
- Ensure the credential has permissions