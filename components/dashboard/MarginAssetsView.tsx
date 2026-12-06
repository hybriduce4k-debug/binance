"use client";

import Link from "next/link";
import { useState } from "react";

type MarginAction = "Borrow" | "Repay" | "Transfer";

const marginAssets = [
  { symbol: "BTC", name: "Bitcoin", amount: "0.00000000", debt: "0.00000000", available: "0.00000000", color: "#f7931a" },
  { symbol: "ETH", name: "Ethereum", amount: "0.00000000", debt: "0.00000000", available: "0.00000000", color: "#627eea" },
  { symbol: "BNB", name: "BNB", amount: "0.00000000", debt: "0.00000000", available: "0.00000000", color: "#f0b90b" },
  { symbol: "USDT", name: "Tether", amount: "0.00000000", debt: "0.00000000", available: "0.00000000", color: "#26a17b" },
];

export function MarginAssetsView() {
  const [marginMode, setMarginMode] = useState<"Cross Margin" | "Isolated Margin">("Cross Margin");
  const [leverage, setLeverage] = useState("5x");
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [dialog, setDialog] = useState<MarginAction | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-6 sm:px-8 lg:px-9">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-7">
          {(["Cross Margin", "Isolated Margin"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setMarginMode(mode)}
              className={`border-b-2 py-3 text-sm font-semibold transition ${
                marginMode === mode ? "border-[#f0b90b] text-[#eaecef]" : "border-transparent text-[#848e9c] hover:text-[#eaecef]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          {(["Borrow", "Repay", "Transfer"] as const).map((action) => (
            <button
              key={action}
              type="button"
              onClick={() => setDialog(action)}
              className={action === "Borrow"
                ? "rounded bg-[#f0b90b] px-4 py-2 text-sm font-semibold text-[#181a20] hover:bg-[#f8d12f]"
                : "rounded bg-[#343c48] px-4 py-2 text-sm font-medium hover:bg-[#414a57]"}
            >
              {action}
            </button>
          ))}
          <div className="relative">
            <button
              type="button"
              aria-label="More margin actions"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((open) => !open)}
              className="rounded px-3 py-2 text-lg text-[#848e9c] hover:bg-[#2b3139] hover:text-[#eaecef]"
            >
              ⋮
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full z-10 mt-2 w-44 rounded-lg border border-[#3b4149] bg-[#2b3139] p-1 shadow-xl">
                <button
                  type="button"
                  onClick={() => { setMoreOpen(false); setDialog("Transfer"); }}
                  className="w-full rounded px-3 py-2 text-left text-sm hover:bg-[#3a424d]"
                >
                  Transfer history
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <section aria-label="Margin account summary" className="mt-4 rounded-2xl border border-[#2b3139] p-6 sm:p-7">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr_auto]">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold">Total balance</h1>
              <button
                type="button"
                aria-label={balanceVisible ? "Hide balance" : "Show balance"}
                onClick={() => setBalanceVisible((visible) => !visible)}
                className="text-[#848e9c] hover:text-[#eaecef]"
              >
                {balanceVisible ? "◉" : "⊘"}
              </button>
            </div>
            <p className="mt-3 flex items-baseline gap-2 text-3xl font-semibold">
              {balanceVisible ? "0.00000000" : "••••••••"} <span className="text-sm">BTC⌄</span>
            </p>
            <p className="mt-2 text-sm text-[#848e9c]">≈ {balanceVisible ? "$0.00" : "••••"}</p>
            <p className="mt-3 text-sm">
              Today&apos;s PNL <span className="ml-1 text-[#848e9c]">ⓘ</span>
              <span className="ml-2 text-[#848e9c]">$0.00 (0.00%) ›</span>
            </p>
            <div className="mt-7 grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-[#c5cad2] underline decoration-dotted underline-offset-4">Borrow Margin Level</p>
                <p className="mt-2 text-[#848e9c]">—</p>
              </div>
              <div>
                <p className="text-[#c5cad2] underline decoration-dotted underline-offset-4">Transfer-Out Margin Level</p>
                <p className="mt-2 text-[#848e9c]">—</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold underline decoration-dotted underline-offset-4">Margin Level</h2>
            <div className="mt-3 flex items-center gap-2">
              <span aria-hidden="true" className="relative flex h-6 w-10 items-center justify-center">
                <span className="absolute h-5 w-10 rotate-[-35deg] rounded-full border-[5px] border-[#f6465d] border-l-[#f0b90b] border-t-[#f0b90b]" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-[#eaecef] shadow" />
              </span>
              <span className="text-3xl font-semibold text-[#0ecb81]">999.00</span>
            </div>
            <div className="mt-16 grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-[#c5cad2] underline decoration-dotted underline-offset-4">Total Debt (BTC)</p>
                <p className="mt-3 text-lg font-semibold">{balanceVisible ? "0.00000000" : "••••••••"}</p>
                <p className="mt-1 text-[#848e9c]">≈ $0.00</p>
              </div>
              <div>
                <p className="text-[#c5cad2] underline decoration-dotted underline-offset-4">Account Equity (BTC)</p>
                <p className="mt-3 text-lg font-semibold">{balanceVisible ? "0.00000000" : "••••••••"}</p>
                <p className="mt-1 text-[#848e9c]">≈ $0.00</p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 lg:justify-end">
            <span className="whitespace-nowrap text-sm font-semibold text-[#f0b90b]">
              {marginMode === "Cross Margin" ? "Cross" : "Isolated"} {leverage}
            </span>
            <label className="sr-only" htmlFor="margin-leverage">Margin leverage</label>
            <select
              id="margin-leverage"
              aria-label="Margin leverage"
              value={leverage}
              onChange={(event) => setLeverage(event.target.value)}
              className="max-w-20 rounded bg-[#181a20] text-sm text-[#848e9c] outline-none"
            >
              <option>3x</option>
              <option>5x</option>
              <option>10x</option>
            </select>
          </div>
        </div>
      </section>

      <section aria-label="Margin assets" className="mt-7 rounded-2xl border border-[#2b3139] p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold">{marginMode} Assets</h2>
          <Link href="/markets" className="text-sm text-[#848e9c] hover:text-[#f0b90b]">View Markets ›</Link>
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[700px] text-sm">
            <thead>
              <tr className="text-xs text-[#848e9c]">
                <th className="py-4 text-left font-normal">Asset</th>
                <th className="py-4 text-right font-normal">Amount</th>
                <th className="py-4 text-right font-normal">Debt</th>
                <th className="py-4 text-right font-normal">Available</th>
                <th className="py-4 text-right font-normal">Action</th>
              </tr>
            </thead>
            <tbody>
              {marginAssets.map((asset) => (
                <tr key={asset.symbol} className="border-t border-[#2b3139]/70 hover:bg-[#20242c]">
                  <td className="py-4">
                    <span className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: asset.color }}>
                        {asset.symbol.slice(0, 1)}
                      </span>
                      <span>
                        <span className="block font-semibold">{asset.symbol}</span>
                        <span className="block text-[#848e9c]">{asset.name}</span>
                      </span>
                    </span>
                  </td>
                  <td className="py-4 text-right">{asset.amount}</td>
                  <td className="py-4 text-right">{asset.debt}</td>
                  <td className="py-4 text-right">{asset.available}</td>
                  <td className="py-4 text-right">
                    <button type="button" onClick={() => setDialog("Borrow")} className="text-[#f0b90b] underline underline-offset-2">Borrow</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setDialog(null); }}>
          <div role="dialog" aria-modal="true" aria-labelledby="margin-dialog-title" className="w-full max-w-md rounded-2xl border border-[#3b4149] bg-[#20242c] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 id="margin-dialog-title" className="text-xl font-semibold">{dialog}</h2>
              <button type="button" onClick={() => setDialog(null)} aria-label="Close" className="text-xl text-[#848e9c] hover:text-white">×</button>
            </div>
            <p className="mt-3 text-sm text-[#848e9c]">This is a demo account. No assets will be borrowed, repaid, or transferred.</p>
            <label className="mt-5 block text-sm">
              Asset
              <select className="mt-2 w-full rounded-lg border border-[#3b4149] bg-[#181a20] px-3 py-3 outline-none">
                <option>USDT</option>
                <option>BTC</option>
                <option>ETH</option>
              </select>
            </label>
            <label className="mt-4 block text-sm">
              Amount
              <input type="number" min="0" placeholder="0.00" className="mt-2 w-full rounded-lg border border-[#3b4149] bg-[#181a20] px-3 py-3 outline-none focus:border-[#f0b90b]" />
            </label>
            <button type="button" onClick={() => setDialog(null)} className="mt-5 w-full rounded-lg bg-[#f0b90b] px-4 py-3 font-semibold text-[#181a20] hover:bg-[#f8d12f]">
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
