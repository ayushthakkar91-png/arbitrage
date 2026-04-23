import { NextResponse } from "next/server";
import { ethers } from "ethers";

const QUOTER_ABI = [
  "function quoteExactInputSingle(address tokenIn, address tokenOut, uint24 fee, uint256 amountIn, uint160 sqrtPriceLimitX96) external returns (uint256 amountOut)",
];

// Uniswap V3 Quoter address on Polygon
const QUOTER_ADDRESS = "0xb27308f9F90D607463bb33eA1BeBb41C27CE5AB6";

// Target Tokens
const WMATIC_ADDRESS = "0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270"; // WMATIC natively
const USDC_ADDRESS = "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359";

// Public RPC
const POLYGON_RPC = "https://1rpc.io/matic";

export async function GET() {
  try {
    const network = new ethers.Network("matic", 137);
    const provider = new ethers.JsonRpcProvider(POLYGON_RPC, network, { staticNetwork: true });
    const quoterContract = new ethers.Contract(QUOTER_ADDRESS, QUOTER_ABI, provider);

    // Amount In: 1 MATIC (18 decimals)
    const amountIn = ethers.parseUnits("1", 18);

    // Try a few standard fee tiers if 3000 fails (though usually 3000 or 500 works for MATIC/USDC)
    const feeTier = 3000;

    let amountOut;
    try {
      amountOut = await quoterContract.quoteExactInputSingle.staticCall(
        WMATIC_ADDRESS,
        USDC_ADDRESS,
        feeTier,
        amountIn,
        0
      );
    } catch (e) {
      console.warn("Failed to quote with fee tier 3000, trying 500");
      amountOut = await quoterContract.quoteExactInputSingle.staticCall(
        WMATIC_ADDRESS,
        USDC_ADDRESS,
        500,
        amountIn,
        0
      );
    }

    // USDC has 6 decimals on Polygon
    const price = ethers.formatUnits(amountOut, 6);

    return NextResponse.json({
      success: true,
      price: parseFloat(price),
    });
  } catch (error: any) {
    console.error("Pricing API Error:", error.message || error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch live price", details: error.message },
      { status: 500 }
    );
  }
}
