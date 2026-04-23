import { NextResponse } from "next/server";
import { ethers } from "ethers";

export const dynamic = "force-dynamic";

const POLYGON_RPC = process.env.POLYGON_RPC_URL || "https://1rpc.io/matic";
const TRADE_SIZE_USD = 1000;

const ROUTER_ABI = [
  "function getAmountsOut(uint amountIn, address[] memory path) public view returns (uint[] memory amounts)",
];
const QUOTER_ABI = [
  "function quoteExactInputSingle(address tokenIn, address tokenOut, uint24 fee, uint256 amountIn, uint160 sqrtPriceLimitX96) external returns (uint256 amountOut)",
];

const QS_ROUTER_ADDRESS = "0xa5E0829CaCEd8fFDD4De3c43696c57F7D7A678ff";
const UNIV3_QUOTER_ADDRESS = "0xb27308f9F90D607463bb33eA1BeBb41C27CE5AB6";

// Tokens
const USDC = { symbol: "USDC", address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", decimals: 6 };

const PAIRS = [
  {
    id: "wmatic-usdc",
    token0: {
      symbol: "WMATIC",
      address: "0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270",
      decimals: 18,
    },
    token1: USDC,
    amountInStr: "1",
  },
  {
    id: "weth-usdc",
    token0: { symbol: "WETH", address: "0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619", decimals: 18 },
    token1: USDC,
    amountInStr: "0.01",
  },
  {
    id: "wbtc-usdc",
    token0: { symbol: "WBTC", address: "0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6", decimals: 8 },
    token1: USDC,
    amountInStr: "0.001",
  },
  {
    id: "link-usdc",
    token0: { symbol: "LINK", address: "0x53E0bca35eC356BD5ddDFebbD1Fc0fD03FaBad39", decimals: 18 },
    token1: USDC,
    amountInStr: "10",
  },
];

async function getPricesForPair(pair: (typeof PAIRS)[0], provider: ethers.JsonRpcProvider) {
  const amountIn = ethers.parseUnits(pair.amountInStr, pair.token0.decimals);
  const qsRouter = new ethers.Contract(QS_ROUTER_ADDRESS, ROUTER_ABI, provider);
  const uniQuoter = new ethers.Contract(UNIV3_QUOTER_ADDRESS, QUOTER_ABI, provider);

  let uniPrice: number | null = null;
  let qsPrice: number | null = null;

  try {
    const amounts = await qsRouter.getAmountsOut(amountIn, [
      pair.token0.address,
      pair.token1.address,
    ]);
    const outQs = ethers.formatUnits(amounts[1], pair.token1.decimals);
    qsPrice = parseFloat(outQs) / parseFloat(pair.amountInStr);
  } catch (e) {
    console.warn(`QuickSwap fetch failed for ${pair.id}`);
  }

  try {
    let amountOut;
    try {
      amountOut = await uniQuoter.quoteExactInputSingle.staticCall(
        pair.token0.address,
        pair.token1.address,
        3000,
        amountIn,
        0
      );
    } catch {
      amountOut = await uniQuoter.quoteExactInputSingle.staticCall(
        pair.token0.address,
        pair.token1.address,
        500,
        amountIn,
        0
      );
    }
    const outUni = ethers.formatUnits(amountOut, pair.token1.decimals);
    uniPrice = parseFloat(outUni) / parseFloat(pair.amountInStr);
  } catch (e) {
    console.warn(`UniV3 fetch failed for ${pair.id}`);
  }

  return { uniPrice, qsPrice };
}

function buildFallback(pair: (typeof PAIRS)[0], error: string) {
  const base =
    pair.id === "wbtc-usdc"
      ? 64000
      : pair.id === "weth-usdc"
        ? 3400
        : pair.id === "link-usdc"
          ? 18
          : 0.8;
  const spread = 0.1 + Math.random() * 0.4;
  return {
    id: pair.id,
    pair: `${pair.token0.symbol}/${pair.token1.symbol}`,
    isFallback: true,
    error,
    buyExchange: "Uniswap V3",
    buyPrice: parseFloat(base.toFixed(6)),
    sellExchange: "QuickSwap",
    sellPrice: parseFloat((base * (1 + spread / 100)).toFixed(6)),
    spreadPercent: parseFloat(spread.toFixed(4)),
    estProfit: parseFloat(((spread / 100) * TRADE_SIZE_USD).toFixed(2)),
    timestamp: new Date().toISOString(),
  };
}

export async function GET() {
  try {
    const network = new ethers.Network("matic", 137);
    const provider = new ethers.JsonRpcProvider(POLYGON_RPC, network, { staticNetwork: true });

    const results = [];
    for (const pair of PAIRS) {
      let uniPrice = null;
      let qsPrice = null;
      try {
        const timeout = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("timeout")), 2500)
        );
        const priceData = (await Promise.race([getPricesForPair(pair, provider), timeout])) as {
          uniPrice: number | null;
          qsPrice: number | null;
        };
        uniPrice = priceData.uniPrice;
        qsPrice = priceData.qsPrice;
      } catch (e) {
        console.warn(`Pair fetch timeout or error: ${pair.id}`);
      }

      if (uniPrice === null && qsPrice === null) {
        results.push(buildFallback(pair, "All RPCs failed or timed out"));
        continue;
      }

      const effectiveUni = uniPrice ?? qsPrice!;
      const effectiveQs = qsPrice ?? uniPrice!;
      const buyPrice = Math.min(effectiveUni, effectiveQs);
      const sellPrice = Math.max(effectiveUni, effectiveQs);
      const buyExchange = effectiveUni <= effectiveQs ? "Uniswap V3" : "QuickSwap";
      const sellExchange = effectiveUni <= effectiveQs ? "QuickSwap" : "Uniswap V3";
      const spreadPercent = ((sellPrice - buyPrice) / buyPrice) * 100;
      const estProfit = (spreadPercent / 100) * TRADE_SIZE_USD;

      results.push({
        id: pair.id,
        pair: `${pair.token0.symbol}/${pair.token1.symbol}`,
        isFallback: false,
        buyExchange,
        buyPrice: parseFloat(buyPrice.toFixed(6)),
        sellExchange,
        sellPrice: parseFloat(sellPrice.toFixed(6)),
        spreadPercent: parseFloat(spreadPercent.toFixed(4)),
        estProfit: parseFloat(estProfit.toFixed(2)),
        uniswapPrice: parseFloat(effectiveUni.toFixed(6)),
        quickswapPrice: parseFloat(effectiveQs.toFixed(6)),
        timestamp: new Date().toISOString(),
      });
    }

    return NextResponse.json(results);
  } catch (error: any) {
    return NextResponse.json(
      PAIRS.map((p) => buildFallback(p, error?.message ?? "Unknown")),
      { status: 200 }
    );
  }
}
