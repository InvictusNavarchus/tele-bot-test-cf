import { webhookCallback } from "grammy";
import { bot } from "./bot";

// Create the webhook handler for Cloudflare Workers
const handleUpdate = webhookCallback(bot, "cloudflare-mod");

export default {
  async fetch(request: Request): Promise<Response> {
    // Optional: verify the request comes from Telegram
    const url = new URL(request.url);

    // Health check endpoint
    if (url.pathname === "/health") {
      return new Response("OK", { status: 200 });
    }

    // Only accept POST requests to the webhook path
    if (request.method === "POST" && url.pathname === "/webhook") {
      try {
        return await handleUpdate(request);
      } catch (error) {
        console.error("Webhook error:", error);
        return new Response("Error", { status: 500 });
      }
    }

    return new Response("Not found", { status: 404 });
  },
};