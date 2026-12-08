"use client";

import Link from "next/link";
import { useState } from "react";
import { AccountHeader } from "@components/dashboard/AccountHeader";
import { AccountSidebar } from "@components/dashboard/AccountSidebar";
import { useAuthStore } from "@stores/useAuthStore";

const dashboardMarkets = [
  { symbol: "BNB", name: "BNB", price: "501.1", exactPrice: "$501.05", change: -2.56, color: "#f0b90b", group: "Hot", volume: 4 },
  { symbol: "BTC", name: "Bitcoin", price: "51,528", exactPrice: "$51,528.45", change: -2.85, color: "#f7931a", group: "Hot", volume: 1 },
  { symbol: "ETH", name: "Ethereum", price: "2,843.62", exactPrice: "$2,843.62", change: -1.32, color: "#627eea", group: "Hot", volume: 2 },
  { symbol: "SOL", name: "Solana", price: "142.71", exactPrice: "$142.71", change: 3.42, color: "#7856ff", group: "Top Gainers", volume: 3 },
  { symbol: "XRP", name: "XRP", price: "0.624", exactPrice: "$0.624", change: 2.18, color: "#6772e5", group: "Top Gainers", volume: 5 },
  { symbol: "MON", name: "Monad", price: "0.008747", exactPrice: "$0.008747", change: 5.85, color: "#7856ff", group: "New Listing", volume: 6 },
];

const marketTabs = ["Holding", "Hot", "New Listing", "Favorite", "Top Gainers", "24h Volume"];

const earnOffers = [
  { coin: "USDC", name: "USD Coin", apr: "5.46%", duration: "Flexible", color: "#2775ca" },
  { coin: "USDT", name: "Tether", apr: "4.98%", duration: "Flexible", color: "#26a17b" },
  { coin: "U", name: "United Stables", apr: "0.76%", duration: "Flexible", color: "#7c6f55" },
  { coin: "BNB", name: "BNB", apr: "0.17% - 61.68%", duration: "Flexible / Locked", color: "#f0b90b" },
  { coin: "BTC", name: "Bitcoin", apr: "0.20% - 34.60%", duration: "Flexible / Locked", color: "#f7931a" },
];

const copyTraders = [
  { name: "Steady Growth", detail: "30-day ROI", value: "+12.48%" },
  { name: "BTC Trend Rider", detail: "30-day ROI", value: "+9.72%" },
  { name: "Balanced Portfolio", detail: "30-day ROI", value: "+7.31%" },
];

export function Dashboard() {
  const userId = useAuthStore((state) => state.userId);
  const [activeMarketTab, setActiveMarketTab] = useState("Hot");
  const [showBalance, setShowBalance] = useState(true);
  const [balanceCurrency, setBalanceCurrency] = useState("BTC");
  const [favoriteMarkets, setFavoriteMarkets] = useState(["BNB", "BTC"]);
  const [discoverTab, setDiscoverTab] = useState<"Earn" | "Copy Trading">("Earn");
  const [subscribedCoins, setSubscribedCoins] = useState<string[]>([]);
  const [followedTraders, setFollowedTraders] = useState<string[]>([]);

  const visibleMarkets = dashboardMarkets.filter((market) => {
    if (activeMarketTab === "Holding") return ["BNB", "BTC", "ETH"].includes(market.symbol);
    if (activeMarketTab === "New Listing") return market.group === "New Listing";
    if (activeMarketTab === "Favorite") return favoriteMarkets.includes(market.symbol);
    if (activeMarketTab === "Top Gainers") return market.change > 0;
    if (activeMarketTab === "24h Volume") return true;
    return market.group === "Hot";
  }).sort((a, b) => activeMarketTab === "24h Volume" ? a.volume - b.volume : 0);

  return (
    <div className="flex h-screen min-h-[600px] flex-col overflow-hidden bg-[#181a20] text-[#eaecef]">
      <AccountHeader />

      <div className="flex min-h-0 flex-1">
        <AccountSidebar activeSection="Dashboard" />

        <main className="min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1120px] px-5 pb-12 pt-7 sm:px-8 lg:px-9">
            <section id="account" className="grid gap-8 lg:grid-cols-[minmax(320px,1.1fr)_minmax(420px,1.9fr)]">
              <div className="flex min-w-0 items-center gap-6">
                <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full bg-[#eaecef]">
                  <svg aria-hidden="true" viewBox="0 0 64 64" className="h-12 w-12">
                    <circle cx="32" cy="23" r="13" fill="#f0b90b" />
                    <path d="M9 58c2-13 11-20 23-20s21 7 23 20" fill="#f0b90b" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h1 className="truncate text-xl font-semibold">{userId?.split("@")[0] || "Demo Trader"}</h1>
                  <div className="mt-3 flex items-center gap-1.5 text-xs text-[#0ecb81]">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#0ecb81] text-[10px]">✓</span>
                    Verified account
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-[#848e9c]">UID</p>
                  <p className="mt-1 flex items-center gap-2">1027744954 <span className="text-[#848e9c]">▢</span></p>
                </div>
                <div>
                  <p className="text-[#848e9c]">VIP Level</p>
                  <p className="mt-1">Regular User ›</p>
                </div>
                <div>
                  <p className="text-[#848e9c]">Following</p>
                  <p className="mt-1">0 ›</p>
                  <p className="mt-7 text-[#848e9c]">Followers</p>
                  <p className="mt-1">0 ›</p>
                </div>
              </div>
            </section>

            <section aria-label="Estimated total value" className="mt-8 rounded-2xl border border-[#2b3139] p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold">Est. Total Value</h2>
                    <button
                      type="button"
                      aria-label={showBalance ? "Hide balance" : "Show balance"}
                      onClick={() => setShowBalance((visible) => !visible)}
                      className="text-[#848e9c] hover:text-[#eaecef]"
                    >
                      {showBalance ? "◉" : "⊘"}
                    </button>
                    <select
                      aria-label="Balance currency"
                      value={balanceCurrency}
                      onChange={(event) => setBalanceCurrency(event.target.value)}
                      className="rounded bg-transparent px-1 text-sm text-[#eaecef] outline-none"
                    >
                      <option className="bg-[#181a20]" value="BTC">BTC</option>
                      <option className="bg-[#181a20]" value="USDT">USDT</option>
                    </select>
                  </div>
                  <p className="mt-3 text-3xl font-semibold tabular-nums">
                    {showBalance ? `0.00 ${balanceCurrency}` : "••••••"}
                  </p>
                  <p className="mt-2 text-sm text-[#848e9c]">≈ {showBalance ? "$0.00" : "••••"}</p>
                  <p className="mt-3 text-sm">
                    Today&apos;s PnL <span className="ml-1 text-[#848e9c]">ⓘ</span>
                    <span className="ml-2 text-[#848e9c]">+ $0.00 (0.00%)</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href="/trade/BTCUSDT" className="rounded bg-[#343c48] px-4 py-2 text-sm font-medium hover:bg-[#414a57]">Deposit</Link>
                  <Link href="/trade/BTCUSDT" className="rounded bg-[#343c48] px-4 py-2 text-sm font-medium hover:bg-[#414a57]">Withdraw</Link>
                  <Link href="/trade/BTCUSDT" className="rounded bg-[#343c48] px-4 py-2 text-sm font-medium hover:bg-[#414a57]">Cash In</Link>
                </div>
              </div>
            </section>

            <section aria-label="Dashboard markets" className="mt-7 rounded-2xl border border-[#2b3139] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold">Markets</h2>
                <Link href="/markets" className="text-sm font-medium text-[#eaecef] hover:text-[#f0b90b]">More ›</Link>
              </div>
              <div className="mt-3 flex gap-6 overflow-x-auto border-b border-[#2b3139]">
                {marketTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveMarketTab(tab)}
                    className={`shrink-0 border-b-2 py-3 text-sm transition ${
                      activeMarketTab === tab ? "border-[#f0b90b] font-semibold text-[#eaecef]" : "border-transparent text-[#848e9c] hover:text-[#eaecef]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-sm">
                  <thead>
                    <tr className="text-xs text-[#848e9c]">
                      <th className="py-4 text-left font-normal">Coin</th>
                      <th className="py-4 text-right font-normal">Coin Price</th>
                      <th className="py-4 text-right font-normal">Change</th>
                      <th className="py-4 text-right font-normal">Trade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleMarkets.map((market) => (
                      <tr key={market.symbol} className="border-t border-[#2b3139]/70 hover:bg-[#20242c]">
                        <td className="py-3">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              aria-label={`${favoriteMarkets.includes(market.symbol) ? "Remove" : "Add"} ${market.symbol} ${favoriteMarkets.includes(market.symbol) ? "from" : "to"} favorites`}
                              onClick={() => setFavoriteMarkets((current) => current.includes(market.symbol) ? current.filter((symbol) => symbol !== market.symbol) : [...current, market.symbol])}
                              className={favoriteMarkets.includes(market.symbol) ? "text-[#f0b90b]" : "text-[#5e6673] hover:text-[#f0b90b]"}
                            >
                              ★
                            </button>
                            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: market.color }}>
                              {market.symbol.slice(0, 1)}
                            </span>
                            <span>
                              <span className="block font-semibold">{market.symbol}</span>
                              <span className="block text-[#848e9c]">{market.name}</span>
                            </span>
                          </div>
                        </td>
                        <td className="py-3 text-right">
                          <span className="block font-medium">{market.price}</span>
                          <span className="block text-[#848e9c]">{market.exactPrice}</span>
                        </td>
                        <td className={`py-3 text-right ${market.change >= 0 ? "text-[#0ecb81]" : "text-[#f6465d]"}`}>
                          {market.change > 0 ? "+" : ""}{market.change.toFixed(2)}%
                        </td>
                        <td className="py-3 text-right">
                          <Link href={`/trade/${market.symbol}USDT`} className="font-medium underline underline-offset-2 hover:text-[#f0b90b]">Trade</Link>
                        </td>
                      </tr>
                    ))}
                    {visibleMarkets.length === 0 && (
                      <tr><td colSpan={4} className="py-8 text-center text-[#848e9c]">No markets in this list yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <section aria-label="Discover and announcements" className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(300px,1fr)]">
              <article className="min-w-0 rounded-2xl border border-[#2b3139] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-2xl font-semibold">Discover</h2>
                  <Link href="/markets" className="text-sm font-medium hover:text-[#f0b90b]">More ›</Link>
                </div>
                <div className="mt-3 flex gap-7 border-b border-[#2b3139]">
                  {(["Earn", "Copy Trading"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setDiscoverTab(tab)}
                      className={`border-b-2 py-2 text-sm transition ${
                        discoverTab === tab ? "border-[#f0b90b] font-semibold text-[#eaecef]" : "border-transparent text-[#848e9c] hover:text-[#eaecef]"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <p className="mt-5 text-sm text-[#848e9c]">
                  {discoverTab === "Earn"
                    ? "Simple & Secure. Search popular coins and start earning."
                    : "Explore demo traders and their recent performance."}
                </p>
                {discoverTab === "Earn" ? (
                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full min-w-[500px] text-sm">
                      <thead>
                        <tr className="text-left text-xs text-[#848e9c]">
                          <th className="py-3 font-normal">Coins</th>
                          <th className="py-3 text-right font-normal">Est. APR</th>
                          <th className="py-3 text-right font-normal">Duration</th>
                          <th className="py-3 text-right font-normal">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {earnOffers.map((offer) => {
                          const subscribed = subscribedCoins.includes(offer.coin);
                          return (
                            <tr key={offer.coin} className="border-t border-[#2b3139]/70">
                              <td className="py-4">
                                <span className="flex items-center gap-2 font-semibold">
                                  <span className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: offer.color }}>
                                    {offer.coin.slice(0, 1)}
                                  </span>
                                  {offer.coin}
                                </span>
                              </td>
                              <td className="py-4 text-right font-medium text-[#0ecb81]">{offer.apr}</td>
                              <td className="py-4 text-right text-[#c5cad2]">{offer.duration}</td>
                              <td className="py-4 text-right">
                                <button
                                  type="button"
                                  aria-label={`${subscribed ? "Unsubscribe from" : "Subscribe to"} ${offer.coin}`}
                                  onClick={() => setSubscribedCoins((current) => subscribed ? current.filter((coin) => coin !== offer.coin) : [...current, offer.coin])}
                                  className="font-medium text-[#f0b90b] underline underline-offset-2 hover:text-[#f8d12f]"
                                >
                                  {subscribed ? "Subscribed" : "Subscribe"}
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="mt-5 divide-y divide-[#2b3139]/70">
                    {copyTraders.map((trader) => {
                      const followed = followedTraders.includes(trader.name);
                      return (
                        <div key={trader.name} className="flex items-center justify-between gap-4 py-4">
                          <div>
                            <p className="font-semibold">{trader.name}</p>
                            <p className="mt-1 text-xs text-[#848e9c]">{trader.detail}</p>
                          </div>
                          <span className="ml-auto text-sm font-medium text-[#0ecb81]">{trader.value}</span>
                          <button
                            type="button"
                            onClick={() => setFollowedTraders((current) => followed ? current.filter((name) => name !== trader.name) : [...current, trader.name])}
                            className="min-w-20 rounded border border-[#3b4149] px-3 py-1.5 text-xs hover:border-[#f0b90b] hover:text-[#f0b90b]"
                          >
                            {followed ? "Following" : "Follow"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>

              <div className="flex min-w-0 flex-col gap-6">
                <article className="flex min-h-[84px] items-center justify-between rounded-2xl border border-[#2b3139] px-6 py-5">
                  <h2 className="text-base font-semibold">Announcements</h2>
                  <Link href="/markets" className="text-sm font-medium hover:text-[#f0b90b]">More ›</Link>
                </article>
                <Link
                  href="/markets"
                  aria-label="Earn together: explore demo earn offers"
                  className="group flex min-h-[142px] items-center justify-between gap-4 rounded-2xl border border-[#2b3139] px-6 py-5 transition hover:border-[#3b4149]"
                >
                  <div>
                    <p className="text-sm font-semibold">EARN TOGETHER</p>
                    <p className="mt-2 text-base font-semibold text-[#f0b90b]">Unlock up to 1,000 USDC</p>
                    <p className="mt-2 text-xs text-[#848e9c]">Explore demo earn products</p>
                  </div>
                  <div aria-hidden="true" className="relative mr-2 h-16 w-20 shrink-0">
                    <span className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#8cbcf8] bg-[#1769c2] text-2xl font-bold text-white shadow-lg">$</span>
                    <span className="absolute bottom-0 left-0 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#77b4f4] bg-[#2479ce] text-lg font-bold text-white shadow-lg">$</span>
                  </div>
                </Link>
                <div aria-label="Promotion slides" className="flex justify-center gap-2">
                  <span className="h-1 w-4 rounded-full bg-[#eaecef]" />
                  <span className="h-1 w-4 rounded-full bg-[#474d57]" />
                  <span className="h-1 w-4 rounded-full bg-[#474d57]" />
                </div>
              </div>
            </section>
            <div className="sr-only" id="subaccounts">
              <span id="settings">Demo account settings</span>
              <span id="assets">Assets</span>
              <span id="orders">Orders</span>
              <span id="referral">Referral</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
