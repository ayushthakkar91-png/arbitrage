import { NextRequest, NextResponse } from "next/server";

interface ArbitrageAlert {
  pair: string;
  buyExchange: string;
  sellExchange: string;
  spread: number;
  estimatedProfit: number;
  buyPrice: number;
  sellPrice: number;
  network: string;
  chatId: string;
  botToken?: string;
}

function formatTelegramMessage(data: ArbitrageAlert): string {
  const profitEmoji =
    data.estimatedProfit > 500 ? "💰💰💰" : data.estimatedProfit > 100 ? "💰💰" : "💰";
  const spreadEmoji = data.spread > 3 ? "🔥" : data.spread > 1.5 ? "⚡" : "📊";

  return `🚨 *ARBITRAGE DETECTED* 🚨

${spreadEmoji} *Pair:* \`${data.pair}\`
🌐 *Network:* ${data.network}

━━━━━━━━━━━━━━━━━━━━

📥 *BUY on* \`${data.buyExchange}\`
   Price: \`$${data.buyPrice.toFixed(4)}\`

📤 *SELL on* \`${data.sellExchange}\`
   Price: \`$${data.sellPrice.toFixed(4)}\`

━━━━━━━━━━━━━━━━━━━━

📈 *Spread:* \`${data.spread.toFixed(3)}%\`
${profitEmoji} *Est. Profit:* \`$${data.estimatedProfit.toFixed(2)} USD\`

⏱ *Time:* \`${new Date().toUTCString()}\`
🤖 *Source:* ArbScan Pro

━━━━━━━━━━━━━━━━━━━━
⚠️ _This is a simulated alert. Always verify before executing._`;
}

export async function POST(req: NextRequest) {
  try {
    const body: ArbitrageAlert = await req.json();

    // Validate required fields
    const required: (keyof ArbitrageAlert)[] = [
      "pair",
      "buyExchange",
      "sellExchange",
      "spread",
      "estimatedProfit",
      "buyPrice",
      "sellPrice",
      "network",
      "chatId",
    ];
    for (const field of required) {
      if (body[field] === undefined || body[field] === null || body[field] === "") {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const botToken = body.botToken || process.env.TELEGRAM_BOT_TOKEN;
    const message = formatTelegramMessage(body);

    // If no bot token provided, return a simulated success (demo mode)
    if (!botToken || botToken === "YOUR_BOT_TOKEN") {
      console.log("📬 [DEMO MODE] Telegram alert payload:");
      console.log(`Chat ID: ${body.chatId}`);
      console.log(message);

      return NextResponse.json({
        success: true,
        demo: true,
        message: "Alert simulated successfully (Demo Mode — no bot token configured)",
        payload: {
          chat_id: body.chatId,
          text: message,
          parse_mode: "Markdown",
        },
        formatted_message: message,
      });
    }

    // Real Telegram API call
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
    const telegramResponse = await fetch(telegramUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: body.chatId,
        text: message,
        parse_mode: "Markdown",
        disable_web_page_preview: true,
      }),
    });

    const telegramData = await telegramResponse.json();

    if (!telegramResponse.ok) {
      return NextResponse.json(
        {
          success: false,
          error: "Telegram API error",
          details: telegramData,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      demo: false,
      message: "Telegram alert sent successfully!",
      telegram_response: telegramData,
    });
  } catch (error) {
    console.error("Telegram alert error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "ok",
    endpoint: "/api/telegram-alert",
    method: "POST",
    description: "Send arbitrage alerts to a Telegram bot",
    required_fields: [
      "pair",
      "buyExchange",
      "sellExchange",
      "spread",
      "estimatedProfit",
      "buyPrice",
      "sellPrice",
      "network",
      "chatId",
    ],
    optional_fields: ["botToken"],
    env_vars: ["TELEGRAM_BOT_TOKEN"],
  });
}
