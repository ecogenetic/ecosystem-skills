import { McpClient } from "./mcp.js";
import { loadConfig, saveConfig, CONFIG_PATH } from "./config.js";

/** Minimal `--flag value` / `--flag` parser. */
function parseArgs(argv) {
  const pos = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const name = a.slice(2);
      const next = argv[i + 1];
      if (next === undefined || next.startsWith("--")) {
        flags[name] = true;
      } else {
        flags[name] = next;
        i++;
      }
    } else {
      pos.push(a);
    }
  }
  return { pos, flags };
}

function requireConfig() {
  const cfg = loadConfig();
  if (!cfg) {
    throw new Error(
      "Not connected. Run: ecosystem connect --url <server-url> --key <api-key>\n" +
        "(or set ECOSYSTEM_URL and ECOSYSTEM_API_KEY)"
    );
  }
  return cfg;
}

async function connectClient() {
  const cfg = requireConfig();
  return new McpClient(cfg.url, cfg.key).connect();
}

async function health(baseUrl, key) {
  const res = await fetch(baseUrl + "/public/v1/health", {
    headers: { "X-API-Key": key },
  });
  if (!res.ok) {
    throw new Error(`Health check failed: HTTP ${res.status} from ${baseUrl}/public/v1/health`);
  }
  return res.json().catch(() => ({}));
}

/** Parse MCP tool output that is expected to be JSON; fail with context. */
function parseJsonTool(text, tool) {
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`${tool} did not return JSON: ${String(text).slice(0, 300)}`);
  }
}

async function cmdConnect(flags) {
  const url = flags.url || flags.server;
  const key = flags.key || flags["api-key"];
  if (!url || !key || key === true) {
    throw new Error("Usage: ecosystem connect --url <server-url> --key <api-key>");
  }
  const base = String(url).replace(/\/+$/, "");
  const h = await health(base, key);
  const mcp = await new McpClient(base, key).connect();
  saveConfig(base, key);
  const status = h.status || h.state || "OK";
  console.log(`Connected to ${base}`);
  console.log(`  health:      ${status}`);
  console.log(`  MCP session: active`);
  console.log(`  config:      saved to ${CONFIG_PATH}`);
}

async function cmdStatus() {
  const cfg = requireConfig();
  const h = await health(cfg.url, cfg.key);
  const mcp = await new McpClient(cfg.url, cfg.key).connect();
  console.log(`instance: ${cfg.url}`);
  console.log(`health:   ${h.status || h.state || "OK"}`);
  console.log(`mcp:      active (session ${mcp.sid.slice(0, 8)}…)`);
  console.log(`config:   ${CONFIG_PATH}`);
}

async function cmdDeployments() {
  const mcp = await connectClient();
  console.log(await mcp.call("list_deployments", {}));
}

async function cmdScore(flags) {
  const deployment = flags.deployment;
  const customer = flags.customer;
  if (!deployment || deployment === true || !customer || customer === true) {
    throw new Error(
      "Usage: ecosystem score --deployment <name> --customer <id> [--offers N] [--channel app]"
    );
  }
  const args = { deployment_name: String(deployment), customer_id: String(customer) };
  if (flags.offers && flags.offers !== true) args.number_offers = Number(flags.offers);
  if (flags.channel && flags.channel !== true) args.channel = String(flags.channel);
  const mcp = await connectClient();
  console.log(await mcp.call("score_customer", args));
}

async function cmdFeedback(flags) {
  const deployment = flags.deployment;
  const uuid = flags.uuid;
  const offer = flags.offer;
  if (!deployment || !uuid || !offer || deployment === true || uuid === true || offer === true) {
    throw new Error(
      "Usage: ecosystem feedback --deployment <name> --uuid <uuid> --offer <offer> [--channel app]"
    );
  }
  const args = {
    deployment_name: String(deployment),
    uuid: String(uuid),
    offer_name: String(offer),
  };
  if (flags.channel && flags.channel !== true) args.channel_name = String(flags.channel);
  const mcp = await connectClient();
  console.log(await mcp.call("send_feedback", args));
}

async function cmdTemplates() {
  const mcp = await connectClient();
  console.log(await mcp.call("generate_solution_template", {}));
}

async function cmdCampaigns(flags) {
  const mcp = await connectClient();
  const args = {};
  if (flags.search && flags.search !== true) args.search = String(flags.search);
  console.log(await mcp.call("campaign_list", args));
}

async function cmdGenerate(pos, flags) {
  const kind = pos[1];
  if (!kind) {
    throw new Error(
      "Usage:\n" +
        "  ecosystem generate campaign --prompt \"...\" [--database db] [--collection col] [--confirm]\n" +
        "  ecosystem generate project --template <template-id> [--train] [--confirm]"
    );
  }
  const mcp = await connectClient();

  if (kind === "project") {
    const template = flags.template;
    if (!template || template === true) {
      throw new Error("Usage: ecosystem generate project --template <template-id> [--confirm]");
    }
    const args = {
      template_id: String(template),
      train: flags.train === undefined ? true : flags.train !== "false",
    };
    if (flags.confirm) {
      args.confirm = true;
      if (flags.description && flags.description !== true) args.description = String(flags.description);
      if (flags["project-id"] && flags["project-id"] !== true) args.project_id = String(flags["project-id"]);
    }
    console.log(await mcp.call("generate_solution_template", args));
    if (!flags.confirm) {
      console.log("\nPlan only — nothing created. Re-run with --confirm to create the project.");
    }
    return;
  }

  if (kind !== "campaign") {
    throw new Error(
      `Unknown generate kind: ${kind}. Use 'campaign' or 'project --template <id>'.`
    );
  }

  const prompt = flags.prompt;
  if (!prompt || prompt === true) {
    if (flags.template && flags.template !== true) {
      throw new Error(
        "Campaign generation is prompt-based — use --prompt.\n" +
          "For template-based projects use: ecosystem generate project --template " + flags.template
      );
    }
    throw new Error(
      "Usage: ecosystem generate campaign --prompt \"...\" [--database db] [--collection col] [--confirm]"
    );
  }

  const intent = parseJsonTool(
    await mcp.call("check_generate_intent", { prompt: String(prompt), kind: "campaign" }),
    "check_generate_intent"
  );
  if (!intent.ok) {
    throw new Error(`check_generate_intent rejected: ${JSON.stringify(intent).slice(0, 300)}`);
  }

  const analysis = parseJsonTool(
    await mcp.call("analyze_generate", {
      prompt: String(prompt),
      kind: "campaign",
      database: flags.database && flags.database !== true ? String(flags.database) : "",
      collection: flags.collection && flags.collection !== true ? String(flags.collection) : "",
      project_id: flags["project-id"] && flags["project-id"] !== true ? String(flags["project-id"]) : "",
    }),
    "analyze_generate"
  );

  console.log(`kind: ${analysis.kind}`);
  if (Array.isArray(analysis.clarifying_questions) && analysis.clarifying_questions.length) {
    console.log("\nClarifying questions (answer before executing):");
    for (const q of analysis.clarifying_questions) console.log(`  - ${q}`);
  }
  const identity = analysis.plan && analysis.plan.spec && analysis.plan.spec.identity;
  if (identity) {
    console.log(`\nCampaign: ${identity.name}`);
    if (identity.campaign_id) console.log(`  id: ${identity.campaign_id}`);
  }

  if (!flags.confirm) {
    console.log("\nPlan only — nothing created.");
    console.log("Re-run with --confirm (and --database/--collection as asked) to create.");
    return;
  }

  const result = await mcp.call("execute_generate", {
    kind: analysis.kind || "campaign",
    plan: analysis.plan || null,
    spec: (analysis.plan && analysis.plan.spec) || null,
    database: flags.database && flags.database !== true ? String(flags.database) : "",
    collection: flags.collection && flags.collection !== true ? String(flags.collection) : "",
    project_id: flags["project-id"] && flags["project-id"] !== true ? String(flags["project-id"]) : "",
    confirm: true,
  });
  console.log(result);
}

async function cmdCall(pos, flags) {
  const tool = pos[1];
  if (!tool) {
    throw new Error("Usage: ecosystem call <tool_name> [--args '<json>']");
  }
  let args = {};
  if (flags.args && flags.args !== true) {
    try {
      args = JSON.parse(String(flags.args));
    } catch {
      throw new Error("--args must be valid JSON");
    }
  }
  const mcp = await connectClient();
  console.log(await mcp.call(String(tool), args));
}

function help() {
  console.log(`ecosystem — command-line interface for ecosystem.ai

Usage: ecosystem <command> [options]

Connection:
  connect --url <server-url> --key <api-key>   Save connection config (~/.ecosystem/config.json)
  status                                       Show instance, health, and MCP session

Deployments & scoring:
  deployments [list]                           List available deployments
  score --deployment <name> --customer <id>    Score a customer [--offers N] [--channel app]
  feedback --deployment <name> --uuid <uuid>   Send feedback [--offer <offer>] [--channel app]

Generation:
  templates                                    List solution templates
  generate project --template <id> [--confirm] Create a project from a solution template
  generate campaign --prompt "..." [--confirm] Plan (and with --confirm create) a campaign

Campaigns:
  campaigns [--search <text>]                  List campaigns

Advanced:
  call <tool_name> [--args '<json>']           Call any MCP tool directly
  help                                         Show this help

Environment: ECOSYSTEM_URL, ECOSYSTEM_API_KEY override the saved config.
Writes require an explicit --confirm; the CLI never confirms implicitly.`);
}

export async function run(argv) {
  const { pos, flags } = parseArgs(argv);
  const cmd = pos[0];
  switch (cmd) {
    case "connect":
      return cmdConnect(flags);
    case "status":
      return cmdStatus();
    case "deployments":
      return cmdDeployments();
    case "score":
      return cmdScore(flags);
    case "feedback":
      return cmdFeedback(flags);
    case "templates":
      return cmdTemplates();
    case "campaigns":
      return cmdCampaigns(flags);
    case "generate":
      return cmdGenerate(pos, flags);
    case "call":
      return cmdCall(pos, flags);
    case "help":
    case undefined:
    case "--help":
    case "-h":
      return help();
    default:
      throw new Error(`Unknown command: ${cmd}. Run 'ecosystem help'.`);
  }
}