import React from "react";
import Link from "next/link";
import { ArrowRight, Code, Zap, Shield, Globe, Terminal, Cpu } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-200">
      {/* ─── PROMO BANNER ─── */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center py-2.5 px-4 text-sm font-medium">
        We just launched ArbScan V2 for enterprise builders. Up to $10k in credits per team.{" "}
        <a href="#" className="underline font-semibold hover:text-blue-100 transition-colors">
          Apply now
        </a>
      </div>

      {/* ─── NAVIGATION ─── */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto border-b border-transparent">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2L2 22h20L12 2z" fill="#fff" fillOpacity="0.8" />
              <path d="M12 8l-6 12h12L12 8z" fill="#fff" />
            </svg>
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">ArbScan</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="#platform" className="hover:text-slate-900 flex items-center gap-1">
            Platform{" "}
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </Link>
          <Link href="#platform" className="hover:text-slate-900 flex items-center gap-1">
            Solutions{" "}
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </Link>
          <Link href="#developers" className="hover:text-slate-900 flex items-center gap-1">
            Developers{" "}
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </Link>
          <Link href="#pricing" className="hover:text-slate-900">
            Pricing
          </Link>
        </div>

        {/* Auth CTA */}
        <div className="flex items-center gap-6">
          <Link
            href="#"
            className="hidden md:block text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Contact sales
          </Link>
          <Link
            href="/dashboard"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2.5 px-5 rounded-lg transition-colors"
          >
            Go to Dashboard
          </Link>
        </div>
      </nav>

      {/* ─── HERO SECTION ─── */}
      <header className="relative overflow-hidden w-full pt-20 pb-32">
        {/* Subtle dot pattern background */}
        <div
          className="absolute inset-0 z-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        ></div>

        {/* Glowing orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400 rounded-full blur-[120px] opacity-10 z-0 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.05] mb-6">
              Infrastructure that executes <span className="text-blue-600">arbitrage</span> at scale
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              The complete blockchain scanning platform trusted by leading MEV searchers and
              enterprise quantitative traders worldwide.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/dashboard"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center gap-2"
              >
                Launch App
              </Link>
              <Link
                href="/dashboard"
                className="text-slate-900 font-semibold hover:text-blue-600 py-3 px-6 flex items-center gap-2 transition-colors"
              >
                Talk to sales <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right graphics / App preview */}
          <div className="relative lg:h-[500px] flex justify-center items-center">
            {/* Mock floating cards representing features */}
            <div className="relative w-full max-w-md bg-slate-900 rounded-2xl shadow-2xl p-6 border border-slate-800 animate-float-slow">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-blue-600/20 flex justify-center items-center border border-blue-500/30">
                    <Zap className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm">Live Scan: Polygon</h3>
                    <p className="text-slate-400 text-xs font-mono">12 RPC Nodes Active</p>
                  </div>
                </div>
                <div className="px-2 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded text-xs font-mono font-medium">
                  CONNECTED
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { pair: "WMATIC/USDC", spread: "+2.4%", profit: "$284.50" },
                  { pair: "WBTC/USDT", spread: "+1.1%", profit: "$142.10" },
                  { pair: "LINK/WETH", spread: "+3.8%", profit: "$412.00" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 rounded-xl bg-slate-800/50 border border-slate-700/50"
                  >
                    <span className="text-slate-200 font-mono text-sm font-medium">
                      {item.pair}
                    </span>
                    <div className="flex items-center gap-4">
                      <span className="text-emerald-400 text-sm font-semibold">{item.spread}</span>
                      <span className="text-white font-mono text-sm">{item.profit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative decorative floating elements */}
            <div className="absolute -top-6 right-0 bg-blue-600 p-4 rounded-xl shadow-xl animate-float-medium shadow-blue-600/30">
              <Code className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -bottom-8 left-10 bg-indigo-600 p-4 rounded-xl shadow-xl animate-float-fast shadow-indigo-600/30">
              <Shield className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </header>

      {/* ─── LOGO CLOUD ─── */}
      <section className="border-y border-slate-200 bg-slate-50 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-semibold text-slate-500 tracking-wide uppercase mb-8">
            Trusted by Top Quantitative Teams
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale">
            <span className="text-2xl font-black font-sans tracking-tighter">AAVE</span>
            <span className="text-2xl font-black font-sans tracking-widest">UNISWAP</span>
            <span className="text-2xl font-bold font-serif italic">Maker</span>
            <span className="text-2xl font-black">Curve</span>
            <span className="text-2xl font-bold font-mono">1inch</span>
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="platform" className="py-32 bg-white max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
            The most powerful suite for DeFi quantitative execution
          </h2>
          <p className="text-lg text-slate-600">
            ArbScan handles node infrastructure, smart contract routing, and atomic execution so you
            can focus on building your trading strategies.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Globe,
              title: "Global RPC Mesh",
              desc: "Connects to hundreds of private nodes across 12+ blockchains for near-zero latency mempool scanning.",
            },
            {
              icon: Cpu,
              title: "Parallel Engine",
              desc: "Our Rust-based backend calculates millions of DEX routing combinations instantly to find multi-hop spreads.",
            },
            {
              icon: Terminal,
              title: "Atomic Execution",
              desc: "Automatically execute Flashbots bundles to ensure your trades either profit or revert with zero gas lost.",
            },
          ].map((feat, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl border border-slate-200 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl mb-6">
                <feat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feat.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── HOW IT WORKS / CODE DEMO ─── */}
      <section id="developers" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight">
              Deploy your bot setup in minutes.
            </h2>
            <p className="text-lg text-slate-400 mb-8 max-w-lg">
              Stop maintaining websocket servers. Just define your custom logic, and our
              infrastructure pipes live execution alpha directly to your webhook or Telegram.
            </p>

            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Select Chain & DEXs",
                  desc: "Configure which networks and liquidity pools you want to monitor.",
                },
                {
                  step: "2",
                  title: "Set Rules",
                  desc: "Adjust your minimum profit threshold, accounting for slippage and gas.",
                },
                {
                  step: "3",
                  title: "Automate",
                  desc: "Connect your Telegram Chat ID or Webhook URL to get instant live feeds.",
                },
              ].map((s, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center flex-shrink-0 text-sm">
                    {s.step}
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{s.title}</h4>
                    <p className="text-slate-400 mt-1">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0D1117] border border-slate-700/50 rounded-xl overflow-hidden shadow-2xl">
            <div className="flex gap-2 px-4 py-3 bg-slate-800/40 border-b border-slate-700/50">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed text-slate-300 overflow-x-auto">
              <span className="text-pink-400">const</span> arbConfig ={" "}
              <span className="text-pink-400">new</span>{" "}
              <span className="text-blue-300">ArbScanner</span>({"{"}
              <br />
              &nbsp;&nbsp;network: <span className="text-yellow-300">'polygon-mainnet'</span>,
              <br />
              &nbsp;&nbsp;dexes: [<span className="text-yellow-300">'uniswap-v3'</span>,{" "}
              <span className="text-yellow-300">'quickswap'</span>],
              <br />
              &nbsp;&nbsp;minProfitThreshold: <span className="text-purple-400">1.5</span>,
              <br />
              &nbsp;&nbsp;gasLimit: <span className="text-purple-400">300000</span>
              <br />
              {"});"}
              <br />
              <br />
              arbConfig.<span className="text-green-300">on</span>(
              <span className="text-yellow-300">'opportunity'</span>,{" "}
              <span className="text-pink-400">async</span> (trade) ={">"} {"{"}
              <br />
              &nbsp;&nbsp;<span className="text-pink-400">if</span> (trade.netProfit {">"}{" "}
              <span className="text-purple-400">50</span>) {"{"}
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-400">await</span>{" "}
              executeFlashbots(trade);
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;sendTelegramAlert(trade.summary);
              <br />
              &nbsp;&nbsp;{"}"}
              <br />
              {"});"}
            </div>
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section className="py-24 bg-slate-50" id="pricing">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Simple, transparent pricing
            </h2>
            <p className="text-lg text-slate-600">
              Start for free, scale to billions without breaking a sweat.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Free */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Free</h3>
              <p className="text-slate-500 mb-6 min-h-[48px]">
                Perfect for exploring and building your first strategies.
              </p>
              <div className="text-5xl font-extrabold text-slate-900 mb-2">
                $0<span className="text-lg font-medium text-slate-500"> /mo</span>
              </div>
              <button className="w-full py-2.5 px-4 rounded-lg bg-blue-50 text-blue-600 font-semibold mb-8 hover:bg-blue-100 transition-colors">
                Get started
              </button>
              <ul className="space-y-4">
                {[
                  "1 Network (Polygon)",
                  "100 Scans per day",
                  "Community Support",
                  "Telegram Alerts (Delayed)",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-slate-600 text-sm">
                    <svg
                      className="w-5 h-5 text-blue-600 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pro */}
            <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl relative transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                Most Popular
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
              <p className="text-slate-400 mb-6 min-h-[48px]">
                For serious searchers executing trades daily.
              </p>
              <div className="text-5xl font-extrabold text-white mb-2">
                $49<span className="text-lg font-medium text-slate-400"> /mo</span>
              </div>
              <Link
                href="/dashboard"
                className="block text-center w-full py-2.5 px-4 rounded-lg bg-blue-600 text-white font-semibold mb-8 hover:bg-blue-500 transition-colors"
              >
                Start free trial
              </Link>
              <ul className="space-y-4">
                {[
                  "All Networks (ETH, BSC, Arb)",
                  "Unlimited Scans",
                  "Priority Mempool Access",
                  "Instant Telegram Alerts",
                  "Auto-execution Webhooks",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-slate-300 text-sm">
                    <svg
                      className="w-5 h-5 text-blue-400 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Enterprise */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Enterprise</h3>
              <p className="text-slate-500 mb-6 min-h-[48px]">
                For institutional quantitative funds scaling massive volumes.
              </p>
              <div className="text-4xl font-extrabold text-slate-900 mb-2 mt-2">Custom</div>
              <button className="w-full py-2.5 px-4 mt-[10px] rounded-lg bg-white border border-slate-300 text-slate-700 font-semibold mb-8 hover:bg-slate-50 transition-colors">
                Contact us
              </button>
              <ul className="space-y-4">
                {[
                  "Dedicated RPC Nodes",
                  "Private Flashbots Relay",
                  "SLA 99.99% Uptime",
                  "24/7 Slack Support",
                  "Custom Integrations",
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-slate-600 text-sm">
                    <svg
                      className="w-5 h-5 text-blue-600 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-white border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 2L2 22h20L12 2z" fill="#fff" fillOpacity="0.8" />
                </svg>
              </div>
              <span className="font-bold text-lg text-slate-900">ArbScan</span>
            </div>
            <p className="text-slate-500 text-sm">
              Building the data infrastructure for the sovereign financial system.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Supernode
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Arbitrage SDK
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Data Feeds
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Developers</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  API Reference
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Tutorials
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  GitHub
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <Link href="#" className="hover:text-blue-600">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-blue-600">
                  Twitter
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
