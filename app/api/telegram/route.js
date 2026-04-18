import { NextResponse } from "next/server";

const RECIPIENT_CHAT_MAP = {
  "09771304647": process.env.TELEGRAM_CHAT_ID_1,
  "09123421341": process.env.TELEGRAM_CHAT_ID_2,
};

function isConfigured(value) {
  return Boolean(value && !String(value).startsWith("YOUR_"));
}

export async function POST(request) {
  try {
    const { recipient, message } = await request.json();

    if (!recipient || !message || !String(message).trim()) {
      return NextResponse.json({ error: "Recipient and message are required." }, { status: 400 });
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = RECIPIENT_CHAT_MAP[recipient];

    if (!isConfigured(botToken)) {
      return NextResponse.json(
        {
          error: "Missing Telegram configuration. Set TELEGRAM_BOT_TOKEN in .env.local.",
        },
        { status: 500 },
      );
    }

    if (!isConfigured(chatId)) {
      const missingKey = recipient === "09771304647" ? "TELEGRAM_CHAT_ID_1" : "TELEGRAM_CHAT_ID_2";
      return NextResponse.json(
        {
          error: `Recipient is not configured. Set ${missingKey} in .env.local.`,
        },
        { status: 400 },
      );
    }

    const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: String(message).trim(),
      }),
    });

    const telegramData = await telegramResponse.json();
    if (!telegramResponse.ok || !telegramData.ok) {
      const telegramError = telegramData?.description || telegramResponse.statusText || "Telegram API rejected the message.";
      const extraHint =
        String(telegramError).toLowerCase().includes("chat not found") ||
        String(telegramError).toLowerCase().includes("forbidden")
          ? "Open the Telegram bot once and send /start, then try again."
          : undefined;

      return NextResponse.json(
        {
          error: extraHint ? `${telegramError} ${extraHint}` : telegramError,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unexpected error while sending message." }, { status: 500 });
  }
}
