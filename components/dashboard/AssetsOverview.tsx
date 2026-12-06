"use client";

import Link from "next/link";
import { useState } from "react";
import { AccountHeader } from "@components/dashboard/AccountHeader";
import { AccountSidebar } from "@components/dashboard/AccountSidebar";
import { MarginAssetsView } from "@components/dashboard/MarginAssetsView";

interface AssetsOverviewProps {
  view?: string;
}

const assetRows = [
  { symbol: "BNB", name: "BNB", amount: "0.00", value: "$0.00", available: "0.00", price: "$500.55", color: "#f0b90b" },
  { symbol: "BTC", name: "Bitcoin", amount: "0.00", value: "$0.00", available: "0.00", price: "$51,413.08", color: "#f7931a" },
  { symbol: "ETH", name: "Ethereum", amount: "0.00", value: "$0.00", available: "0.00", price: "$2,843.62", color: "#627eea" },
  { symbol: "USDT", name: "Tether", amount: "0.00", value: "$0.00", available: "0.00", price: "$1.00", color: "#26a17b" },
];

const validViews = ["overview", "spot", "margin", "third-party"];

export function AssetsOverview({ view }: AssetsOverviewProps) {
  const activeView = view && validViews.includes(view) ? view : "overview";
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [assetView, setAssetView] = useState<"Asset View" | "Account View">("Asset View");
  const [query, setQuery] = useState("");
  const [hideSmallAssets, setHideSmallAssets] = useState(false);
  const [smallAmountExchange, setSmallAmountExchange] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [openAssetMenu, setOpenAssetMenu] = useState<string | null>(null);

  const visibleAssets = assetRows.filter((asset) =>
    (!hideSmallAssets || Number(asset.amount) > 0) &&
    (!query || `${asset.symbol} ${asset.name}`.toLowerCase().includes(query.toLowerCase()))
  );
  const isSpotView = activeView === "spot";
  const heading = activeView === "overview" ? "My Assets" : assetViewsTitle(activeView);
  const displayedAssets = isSpotView
    ? [...visibleAssets].sort((a, b) => ["BTC", "ETH", "BNB", "USDT"].indexOf(a.symbol) - ["BTC", "ETH", "BNB", "USDT"].indexOf(b.symbol))
    : visibleAssets;

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#181a20] text-[#eaecef]">
      <AccountHeader />
      <div className="flex min-h-0 flex-1">
        <AccountSidebar activeSection="Assets" activeAssetView={activeView} />
        <main className="min-w-0 flex-1 overflow-y-auto">
          {activeView === "margin" ? <MarginAssetsView /> : (
          <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-6 sm:px-8 lg:px-9">
            <section aria-label="Estimated total value" className="relative min-h-[205px] rounded-2xl border border-[#2b3139] p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-lg font-semibold">Est. Total Value</h1>
                    <button
                      type="button"
                      aria-label={balanceVisible ? "Hide balance" : "Show balance"}
                      onClick={() => setBalanceVisible((visible) => !visible)}
                      className="text-[#848e9c] hover:text-[#eaecef]"
                    >
                      {balanceVisible ? "◉" : "⊘"}
                    </button>
                  </div>
                  <p className="mt-3 text-3xl font-semibold">
                    {balanceVisible ? "0.00" : "••••"}
                    <select aria-label="Value currency" className="ml-2 bg-transparent align-middle text-sm outline-none" defaultValue="BTC">
                      <option className="bg-[#181a20]">BTC</option>
                      <option className="bg-[#181a20]">USDT</option>
                    </select>
                  </p>
                  <p className="mt-2 text-sm text-[#848e9c]">≈ {balanceVisible ? "$0.00" : "••••"}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["Deposit", "Withdraw", "Transfer"].map((action) => (
                    <Link key={action} href="/trade/BTCUSDT" className="rounded bg-[#343c48] px-4 py-2 text-sm font-medium hover:bg-[#414a57]">
                      {action}
                    </Link>
                  ))}
                  {isSpotView ? (
                    <div className="relative">
                      <button
                        type="button"
                        aria-label="More asset actions"
                        aria-expanded={moreOpen}
                        onClick={() => setMoreOpen((open) => !open)}
                        className="rounded bg-transparent px-3 py-2 text-lg text-[#c5cad2] hover:bg-[#2b3139]"
                      >
                        ⋮
                      </button>
                      {moreOpen && (
                        <div className="absolute right-0 top-full z-10 mt-2 w-40 rounded-lg border border-[#3b4149] bg-[#2b3139] p-1 shadow-xl">
                          <button
                            type="button"
                            onClick={() => { setMoreOpen(false); setHistoryOpen(true); }}
                            className="w-full rounded px-3 py-2 text-left text-sm hover:bg-[#3a424d]"
                          >
                            Transaction History
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setHistoryOpen((open) => !open)}
                      aria-expanded={historyOpen}
                      className="rounded bg-[#343c48] px-4 py-2 text-sm font-medium hover:bg-[#414a57]"
                    >
                      History
                    </button>
                  )}
                </div>
              </div>
              {isSpotView && (
                <p className="mt-4 text-sm">
                  Today&apos;s PnL <span className="ml-1 text-[#848e9c]">ⓘ</span>
                  <span className="ml-2 text-[#848e9c]">+ $0.00 (0.00%) ›</span>
                </p>
              )}
              {historyOpen && (
                <p className="mt-5 rounded-lg bg-[#20242c] px-4 py-3 text-sm text-[#848e9c]">
                  No asset transactions in this demo account yet.
                </p>
              )}
              <button
                type="button"
                aria-label="Expand asset summary"
                onClick={() => setHistoryOpen((open) => !open)}
                className="absolute -bottom-px left-1/2 flex h-6 w-14 -translate-x-1/2 items-center justify-center rounded-t-xl border border-b-0 border-[#2b3139] bg-[#181a20] text-[#848e9c] hover:text-[#eaecef]"
              >
                ⌄
              </button>
            </section>

            <section aria-label={isSpotView ? "Spot assets" : "My Assets"} className="mt-7 rounded-2xl border border-[#2b3139] p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold">{isSpotView ? "Spot" : heading}</h2>
                {!isSpotView && <Link href="/markets" className="text-sm font-medium hover:text-[#f0b90b]">View All 350+ Coins ›</Link>}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                {!isSpotView && <div className="flex gap-7">
                  {(["Asset View", "Account View"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setAssetView(tab)}
                      className={`border-b-2 py-2 text-sm transition ${
                        assetView === tab ? "border-[#f0b90b] font-semibold text-[#eaecef]" : "border-transparent text-[#848e9c] hover:text-[#eaecef]"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>}
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <label className="flex items-center gap-2 rounded-lg border border-[#3b4149] px-3 py-1.5 text-[#848e9c]">
                    <span aria-hidden="true">⌕</span>
                    <input
                      aria-label="Search assets"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search"
                      className="w-24 bg-transparent text-[#eaecef] outline-none placeholder:text-[#848e9c]"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => setSmallAmountExchange((enabled) => !enabled)}
                    aria-pressed={smallAmountExchange}
                    className={smallAmountExchange ? "text-[#f0b90b]" : "text-[#c5cad2]"}
                  >
                    ◉ Small Amount Exchange
                  </button>
                  <label className="flex items-center gap-2 whitespace-nowrap text-[#c5cad2]">
                    <input
                      type="checkbox"
                      checked={hideSmallAssets}
                      onChange={(event) => setHideSmallAssets(event.target.checked)}
                      className="accent-[#f0b90b]"
                    />
                    Hide assets &lt;1 USD
                  </label>
                </div>
              </div>

              {smallAmountExchange && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#20242c] px-4 py-3 text-sm">
                  <span className="text-[#848e9c]">Convert small balances to BNB (demo)</span>
                  <button type="button" onClick={() => setSmallAmountExchange(false)} className="text-[#f0b90b]">Done</button>
                </div>
              )}

              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[700px] text-sm">
                  <thead>
                    <tr className="text-xs text-[#848e9c]">
                      <th className="py-4 text-left font-normal">Asset</th>
                      <th className="py-4 text-right font-normal">{assetView === "Asset View" ? "Amount" : "Account Amount"}</th>
                      {isSpotView ? (
                        <th className="py-4 text-right font-normal">Available</th>
                      ) : (
                        <th className="py-4 text-right font-normal">Asset Price</th>
                      )}
                      <th className="py-4 text-right font-normal">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedAssets.map((asset) => (
                      <tr key={asset.symbol} className="border-t border-[#2b3139]/70 hover:bg-[#20242c]">
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: asset.color }}>
                              {asset.symbol.slice(0, 1)}
                            </span>
                            <span>
                              <span className="block font-semibold">{asset.symbol}</span>
                              <span className="block text-[#848e9c]">{asset.name}</span>
                            </span>
                          </div>
                        </td>
                        <td className="py-4 text-right">
                          <span className="block">{asset.amount}</span>
                          <span className="block text-[#848e9c]">{asset.value}</span>
                        </td>
                        <td className="py-4 text-right">
                          {isSpotView ? asset.available : asset.price}
                        </td>
                        <td className="py-4 text-right">
                          {isSpotView ? (
                            <div className="relative flex items-center justify-end gap-4">
                              <Link href={`/trade/${asset.symbol}USDT`} className="font-medium underline underline-offset-2 hover:text-[#f0b90b]">Convert</Link>
                              <Link href="/markets" className="font-medium underline underline-offset-2 hover:text-[#f0b90b]">Earn</Link>
                              <button
                                type="button"
                                aria-label={`${asset.symbol} actions`}
                                aria-expanded={openAssetMenu === asset.symbol}
                                onClick={() => setOpenAssetMenu((current) => current === asset.symbol ? null : asset.symbol)}
                                className="px-1 text-lg text-[#848e9c] hover:text-[#eaecef]"
                              >
                                ⋮
                              </button>
                              {openAssetMenu === asset.symbol && (
                                <div className="absolute right-0 top-full z-10 mt-1 w-36 rounded-lg border border-[#3b4149] bg-[#2b3139] p-1 text-left shadow-xl">
                                  <Link href={`/trade/${asset.symbol}USDT`} onClick={() => setOpenAssetMenu(null)} className="block rounded px-3 py-2 text-sm hover:bg-[#3a424d]">
                                    Trade {asset.symbol}
                                  </Link>
                                  <Link href="/assets" onClick={() => setOpenAssetMenu(null)} className="block rounded px-3 py-2 text-sm hover:bg-[#3a424d]">
                                    Asset Overview
                                  </Link>
                                </div>
                              )}
                            </div>
                          ) : (
                            <Link href={`/trade/${asset.symbol}USDT`} className="font-medium underline underline-offset-2 hover:text-[#f0b90b]">Cash In</Link>
                          )}
                        </td>
                      </tr>
                    ))}
                    {displayedAssets.length === 0 && (
                      <tr><td colSpan={4} className="py-8 text-center text-[#848e9c]">No assets match your search.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
          )}
        </main>
      </div>
    </div>
  );
}

function assetViewsTitle(view: string) {
  switch (view) {
    case "spot": return "Spot Assets";
    case "margin": return "Margin";
    case "third-party": return "Third-Party Wallet";
    default: return "My Assets";
  }
}
