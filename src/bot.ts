import { Bot, Context } from "grammy";
import { registerHandlers } from "./handlers";
import { responseTimeMiddleware } from "./middleware";

// ─── Configuration ───────────────────────────────────────────────
const BOT_TOKEN = process.env.BOT_TOKEN ?? "";
const WEBHOOK_URL = process.env.WEBHOOK_URL ?? "";
const MODE = WEBHOOK_URL ? "webhook" : "polling";

if (!BOT_TOKEN) {
  throw new Error("BOT_TOKEN environment variable is required!");
}

// ─── Create Bot Instance ─────────────────────────────────────────
const bot = new Bot<Context>(BOT_TOKEN);

// ─── Install Middleware (order matters!) ─────────────────────────
bot.use(responseTimeMiddleware);

// ─── Register All Handlers ───────────────────────────────────────
registerHandlers(bot);

// ─── Error Handling ──────────────────────────────────────────────
bot.catch((err) => {
  const ctx = err.ctx;
  console.error(`Error handling update ${ctx.update.update_id}:`, err.error);
});

// ─── Start Based on Mode ─────────────────────────────────────────
if (MODE === "polling") {
  // LOCAL DEVELOPMENT: long polling, no webhook needed
  console.log("🚀 Starting in POLLING mode (local development)...");
  bot.start();
} else {
  // PRODUCTION: export webhook handler for Cloudflare
  console.log("🌐 Starting in WEBHOOK mode (Cloudflare)...");
  // The webhook setup is handled in the Cloudflare worker entry (see below)
}

export { bot, WEBHOOK_URL };