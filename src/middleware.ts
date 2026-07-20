import type { Context, NextFunction } from "grammy";

const BOT_DEVELOPER = 123456; // ← your Telegram user ID

export async function responseTimeMiddleware(
  ctx: Context,
  next: NextFunction,
): Promise<void> {
  const before = Date.now();
  await next();
  const after = Date.now();
  console.log(`⏱️ Response time: ${after - before}ms`);
}