"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AccountHeader } from "@components/dashboard/AccountHeader";

type Market = {
  symbol: string;
  name: string;
  price: string;
  change: number;
  volume: string;
  marketCap: string;
  group: string;
  category: string;
  color: string;
  favorite?: boolean;
};

const markets: Market[] = [
  { symbol: "BNB", name: "BNB", price: "$530.64", change: -6.39, volume: "$1.08B", marketCap: "$77.2B", group: "Crypto", category: "BSC", color: "#f0b90b", favorite: true },
  { symbol: "BTC", name: "Bitcoin", price: "$55,815.48", change: -6.98, volume: "$43.21B", marketCap: "$1.12T", group: "Crypto", category: "Layer 1 / Layer 2", color: "#f7931a", favorite: true },
  { symbol: "ETH", name: "Ethereum", price: "$1,568.51", change: -6.77, volume: "$18.46B", marketCap: "$188.6B", group: "Crypto", category: "Layer 1 / Layer 2", color: "#627eea", favorite: true },
  { symbol: "SOL", name: "Solana", price: "$66.66", change: -8.48, volume: "$3.84B", marketCap: "$31.2B", group: "Crypto", category: "Solana", color: "#111827" },
  { symbol: "XRP", name: "XRP", price: "$0.52", change: 1.24, volume: "$1.42B", marketCap: "$28.7B", group: "Crypto", category: "Payments", color: "#6772e5" },
  { symbol: "MON", name: "Monad", price: "$0.008747", change: 2.85, volume: "$42.1M", marketCap: "$8.7M", group: "New", category: "Seed", color: "#7856ff" },
  { symbol: "MEME", name: "MemeCore", price: "$0.000487", change: 66.78, volume: "$12.8M", marketCap: "$4.3M", group: "Alpha", category: "MEME", color: "#f0a000" },
  { symbol: "NVDA", name: "NVIDIA (bStock)", price: "$151.31", change: -1.45, volume: "$26.3M", marketCap: "$3.6T", group: "TradFi", category: "bStocks", color: "#76b900" },
];

const overviewCards = [
  {
    title: "Top",
    coins: [
      { symbol: "BNB", name: "BNB", price: "$530.64", change: "-6.39%", color: "#f0b90b", href: "/trade/BNBUSDT" },
      { symbol: "BTC", name: "Bitcoin", price: "$55.81K", change: "-6.98%", color: "#f7931a", href: "/trade/BTCUSDT" },
      { symbol: "ETH", name: "Ethereum", price: "$1.56K", change: "-6.77%", color: "#627eea", href: "/trade/ETHUSDT" },
    ],
  },
  {
    title: "New",
    coins: [
      { symbol: "MON", name: "Monad", price: "$0.008747", change: "+2.85%", color: "#7856ff", href: "/trade/MONUSDT" },
      { symbol: "MINIMAXB", name: "MiniMax", price: "$16.76", change: "+15.91%", color: "#f47b68", href: "/trade/MINIMAXBUSDT" },
      { symbol: "TENCENT", name: "Tencent", price: "$43.71", change: "-0.70%", color: "#4285d4", href: "/trade/TENCENTUSDT" },
    ],
  },
  {
    title: "Top Gainer",
    coins: [
      { symbol: "MEME", name: "MemeCore", price: "$0.000487", change: "+66.78%", color: "#f0a000", href: "/trade/MEMEUSDT" },
      { symbol: "QNTB", name: "Quanta", price: "$47.54", change: "+23.93%", color: "#c5a45d", href: "/trade/QNTBUSDT" },
      { symbol: "MVLLB", name: "Movella", price: "$9.76", change: "+23.70%", color: "#e1c277", href: "/trade/MVLLBUSDT" },
    ],
  },
  {
    title: "Top Volume",
    coins: [
      { symbol: "BTC", name: "Bitcoin", price: "$55.81K", change: "-6.98%", color: "#f7931a", href: "/trade/BTCUSDT" },
      { symbol: "ETH", name: "Ethereum", price: "$1.56K", change: "-6.77%", color: "#627eea", href: "/trade/ETHUSDT" },
      { symbol: "SOL", name: "Solana", price: "$66.66", change: "-8.48%", color: "#111827", href: "/trade/SOLUSDT" },
    ],
  },
];

const marketTypes = ["Favorites", "Cryptos", "Spot", "Futures", "TradFi", "Alpha", "New", "Zones"];
const categories = ["All", "bStocks", "tCommodities", "BSC", "Solana", "RWA", "MEME", "Payments", "AI", "Layer 1 / Layer 2", "Seed", "Launchpool", "Megadrop", "Gaming"];

export function MarketsOverview() {
  const [activeOverview, setActiveOverview] = useState("Overview");
  const [activeMarketType, setActiveMarketType] = useState("Cryptos");
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState(() => new Set(markets.filter((market) => market.favorite).map((market) => market.symbol)));

  const filteredMarkets = useMemo(() => {
    const query = search.trim().toLowerCase();
    return markets.filter((market) => {
      const matchesSearch = !query || market.symbol.toLowerCase().includes(query) || market.name.toLowerCase().includes(query);
      const matchesType =
        activeMarketType === "Cryptos" || activeMarketType === "Spot" || activeMarketType === "Zones" ||
        (activeMarketType === "Favorites" && favorites.has(market.symbol)) ||
        (activeMarketType === "Futures" && ["BTC", "ETH", "BNB"].includes(market.symbol)) ||
        (activeMarketType === "TradFi" && market.group === "TradFi") ||
        (activeMarketType === "Alpha" && market.group === "Alpha") ||
        (activeMarketType === "New" && market.group === "New");
      const matchesCategory = activeCategory === "All" || market.category === activeCategory;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [activeCategory, activeMarketType, favorites, search]);

  function toggleFavorite(symbol: string) {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(symbol)) next.delete(symbol);
      else next.add(symbol);
      return next;
    });
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#181a20] text-[#eaecef]">
      <AccountHeader />
      <main className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-6 sm:px-8 lg:px-11">
          <div className="flex gap-7 border-b border-[#2b3139] text-sm font-semibold">
            {["Overview", "Trading Data", "Token Unlock"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveOverview(tab)}
                className={`border-b-2 pb-3 transition ${activeOverview === tab ? "border-[#f0b90b] text-[#eaecef]" : "border-transparent text-[#848e9c] hover:text-[#eaecef]"}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <section aria-label="Market highlights" className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {overviewCards.map((card) => (
              <article key={card.title} className="rounded-2xl border border-[#2b3139] p-4">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                  <h2>{card.title}</h2>
                  <a href="#market-list" className="text-[#848e9c] hover:text-[#f0b90b]">More ›</a>
                </div>
                <div className="space-y-1">
                  {card.coins.map((coin) => (
                    <Link key={coin.symbol} href={coin.href} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 rounded-lg px-1 py-2 text-sm hover:bg-[#232831]">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: coin.color }}>
                          {coin.symbol.slice(0, 1)}
                        </span>
                        <span className="truncate font-semibold">{coin.symbol}</span>
                      </span>
                      <span className="text-right">{coin.price}</span>
                      <span className={`min-w-[58px] text-right ${coin.change.startsWith("+") ? "text-[#0ecb81]" : "text-[#f6465d]"}`}>{coin.change}</span>
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </section>

          <section className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2b3139]">
              <div className="flex flex-wrap gap-x-7">
                {marketTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setActiveMarketType(type)}
                    className={`border-b-2 py-3 text-sm transition ${activeMarketType === type ? "border-[#f0b90b] font-semibold text-[#eaecef]" : "border-transparent text-[#848e9c] hover:text-[#eaecef]"}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <label className="mb-2 flex items-center gap-2 rounded-lg border border-[#3b4149] px-3 py-1.5 text-sm text-[#848e9c]">
                <span aria-hidden="true">⌕</span>
                <input
                  aria-label="Search markets"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search"
                  className="w-24 bg-transparent text-[#eaecef] outline-none placeholder:text-[#848e9c]"
                />
              </label>
            </div>

            <div className="flex gap-2 overflow-x-auto py-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-lg px-3 py-2 text-xs transition ${activeCategory === category ? "bg-[#2b3139] font-semibold text-[#eaecef]" : "text-[#848e9c] hover:text-[#eaecef]"}`}
                >
                  {category}{category === "bStocks" && <span className="ml-1 rounded bg-[#f0b90b] px-1 text-[9px] text-[#181a20]">New</span>}
                </button>
              ))}
            </div>
          </section>

          <section id="market-list">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold">
                  {activeOverview === "Overview" ? "Top Tokens by Market Capitalization" : activeOverview}
                </h2>
                <p className="mt-2 text-xs text-[#848e9c]">
                  Demo market overview with sample prices, 24-hour changes, trading volume, and market capitalization.
                </p>
              </div>
              <label className="flex items-center gap-2 rounded-lg border border-[#3b4149] px-3 py-2 text-xs text-[#eaecef]">
                Period
                <select className="bg-[#181a20] outline-none" defaultValue="24h" aria-label="Market period">
                  <option>24h</option>
                  <option>7d</option>
                </select>
              </label>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[840px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#2b3139] text-left text-xs text-[#848e9c]">
                    <th className="py-4 pr-4 font-normal">Name</th>
                    <th className="px-4 py-4 text-right font-normal">Price</th>
                    <th className="px-4 py-4 text-right font-normal">24h Change</th>
                    <th className="px-4 py-4 text-right font-normal">24h Volume</th>
                    <th className="px-4 py-4 text-right font-normal">Market Cap</th>
                    <th className="py-4 pl-4 text-right font-normal">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMarkets.map((market) => (
                    <tr key={market.symbol} className="border-b border-[#2b3139]/70 transition hover:bg-[#20242c]">
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => toggleFavorite(market.symbol)}
                            aria-label={`${favorites.has(market.symbol) ? "Remove" : "Add"} ${market.symbol} ${favorites.has(market.symbol) ? "from" : "to"} favorites`}
                            className={`text-base ${favorites.has(market.symbol) ? "text-[#f0b90b]" : "text-[#5e6673] hover:text-[#f0b90b]"}`}
                          >
                            ★
                          </button>
                          <span className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white" style={{ backgroundColor: market.color }}>
                            {market.symbol.slice(0, 1)}
                          </span>
                          <Link href={`/trade/${market.symbol}USDT`} className="whitespace-nowrap font-semibold hover:text-[#f0b90b]">
                            {market.symbol} <span className="font-normal text-[#848e9c]">{market.name}</span>
                          </Link>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right font-medium">{market.price}</td>
                      <td className={`px-4 py-4 text-right ${market.change >= 0 ? "text-[#0ecb81]" : "text-[#f6465d]"}`}>
                        {market.change > 0 ? "+" : ""}{market.change.toFixed(2)}%
                      </td>
                      <td className="px-4 py-4 text-right">{market.volume}</td>
                      <td className="px-4 py-4 text-right">{market.marketCap}</td>
                      <td className="py-4 pl-4 text-right">
                        <Link href={`/trade/${market.symbol}USDT`} className="rounded-lg bg-[#f0b90b] px-4 py-2 text-xs font-semibold text-[#181a20] hover:bg-[#f8d12f]">
                          Trade
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {filteredMarkets.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-sm text-[#848e9c]">No markets match your filters.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
