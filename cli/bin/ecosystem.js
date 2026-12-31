#!/usr/bin/env node
import { run } from "../src/commands.js";

run(process.argv.slice(2)).catch((err) => {
  console.error(`error: ${err.message}`);
  process.exit(1);
});