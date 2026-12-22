
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("Hot Wheels bot endpoint is ready!");
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;

  if (!token || !secret) {
    return res.status(500).send("Bot configuration is incomplete.");
  }

  if (
    req.headers["x-telegram-bot-api-secret-token"] !== secret
  ) {
    return res.status(401).send("Unauthorized");
  }

  const message = req.body?.message;

  if (message?.text === "/start" && message.chat?.id) {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: message.chat.id,
        text: "Welcome! Your Hot Wheels Restock Alert Bot is being set up. 🚗"
      })
    });
  }

  return res.status(200).send("OK");
}
