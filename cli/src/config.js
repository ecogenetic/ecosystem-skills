import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";

export const CONFIG_PATH = join(homedir(), ".ecosystem", "config.json");

/**
 * Load connection config. Environment variables take precedence:
 *   ECOSYSTEM_URL, ECOSYSTEM_API_KEY
 * Otherwise read ~/.ecosystem/config.json (written by `ecosystem connect`).
 */
export function loadConfig() {
  const url = process.env.ECOSYSTEM_URL;
  const key = process.env.ECOSYSTEM_API_KEY;
  if (url && key) {
    return { url: String(url).replace(/\/+$/, ""), key: String(key) };
  }
  try {
    const cfg = JSON.parse(readFileSync(CONFIG_PATH, "utf8"));
    if (cfg.url && cfg.key) {
      return { url: String(cfg.url).replace(/\/+$/, ""), key: String(cfg.key) };
    }
  } catch {
    // no config file — fall through
  }
  return null;
}

/** Persist connection config with owner-only permissions. */
export function saveConfig(url, key) {
  mkdirSync(dirname(CONFIG_PATH), { recursive: true });
  writeFileSync(CONFIG_PATH, JSON.stringify({ url, key }, null, 2) + "\n", {
    mode: 0o600,
  });
  chmodSync(CONFIG_PATH, 0o600);
}