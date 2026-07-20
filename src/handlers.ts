import { Composer, Context } from "grammy";

export function registerHandlers(bot: Composer<Context>): void {
  // /start command
  bot.command("start", async (ctx: Context) => {
      await ctx.reply("Welcome! I'm your bot. 🤖");
  });

  // /help command
  bot.command("help", async (ctx) => {
    await ctx.reply(
      "<b>Available commands:</b>\n/start - Start the bot\n/help - Show this message\n/echo &lt;text&gt; - Echo your text",
      { parse_mode: "HTML" },
    );
  });

  // /echo with arguments
  bot.command("echo", async (ctx) => {
    const text = ctx.match; // everything after "/echo "
    if (!text) {
      await ctx.reply("Usage: /echo <your text here>");
      return;
    }
    await ctx.reply(text);
  });

  // React to messages
  bot.on("message:text", async (ctx) => {
    await ctx.reply(`You said: "${ctx.msg.text}"`);
  });

  // Handle photos
  bot.on("message:photo", async (ctx) => {
    const photo = ctx.msg.photo;
    if (photo && photo.length > 0) {
      const fileId = photo[photo.length - 1].file_id;
      await ctx.reply(`Got your photo! File ID: ${fileId}`);
    }
  });
}