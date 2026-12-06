"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AccountHeader } from "@components/dashboard/AccountHeader";

const hotCryptos = [
  { symbol: "BNB", price: "$498.47", change: "-2.76%", color: "#f0b90b", mark: "◆" },
  { symbol: "BTC", price: "$51,253.50", change: "-3.38%", color: "#f7931a", mark: "₿" },
  { symbol: "ETH", price: "$1,566.33", change: "+2.87%", color: "#627eea", mark: "♦" },
  { symbol: "SOL", price: "$66.82", change: "+3.63%", color: "#161b22", mark: "≋" },
  { symbol: "XRP", price: "$0.8128", change: "-7.42%", color: "#252a32", mark: "×" },
];

function PaymentMark({ name }: { name: string }) {
  const markClass = "flex h-[28px] min-w-[28px] items-center justify-center rounded-md bg-[#232831] px-1 text-[11px] font-bold";

  if (name === "mPesa") {
    return <span className={`${markClass} bg-[#16b765] text-[8px] text-white`}>M-PESA</span>;
  }
  if (name === "Apple Pay") {
    return <span className={`${markClass} text-[#eaecef]`}>Pay</span>;
  }
  if (name === "Visa") {
    return <span className={`${markClass} text-[#3d79c7]`}>VISA</span>;
  }
  if (name === "Google Pay") {
    return <span className={`${markClass} text-base font-semibold text-[#4285f4]`}>G</span>;
  }
  return <span className={`${markClass} text-[#848e9c]`}>▣</span>;
}

export function BuyCryptoPage() {
  const router = useRouter();
  const [verificationOpen, setVerificationOpen] = useState(false);
  const [amount, setAmount] = useState("");

  return (
    <div className="flex min-h-screen flex-col bg-[#181a20] text-[#eaecef]">
      <AccountHeader />

      <nav aria-label="Buy crypto navigation" className="shrink-0 border-b border-[#2b3139]">
        <div className="mx-auto flex h-[34px] max-w-[1160px] items-center justify-between px-5 sm:px-8">
          <div className="flex h-full items-center gap-6 text-[14px]">
            <Link href="/buy-crypto" aria-current="page" className="relative flex h-full items-center font-medium text-[#eaecef] after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:bg-[#f0b90b]">
              Buy &amp; Sell
            </Link>
            <Link href="/fiat/deposit/EUR" className="text-[#848e9c] transition hover:text-[#eaecef]">Deposit</Link>
            <Link href="/assets" className="text-[#848e9c] transition hover:text-[#eaecef]">Withdraw</Link>
          </div>
          <div className="flex items-center gap-5 text-[14px] text-[#848e9c]">
            <Link href="/dashboard#orders" className="flex items-center gap-1.5 transition hover:text-[#eaecef]">
              <span aria-hidden="true">▣</span> Orders
            </Link>
            <Link href="/markets" className="flex items-center gap-1.5 transition hover:text-[#eaecef]">
              <span aria-hidden="true">ⓘ</span> FAQ
            </Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-5 pb-12 pt-14 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,470px)_minmax(0,435px)] lg:justify-between">
          <section aria-labelledby="buy-crypto-title">
            <h1 id="buy-crypto-title" className="text-[44px] font-semibold leading-[1.15] tracking-[-0.03em]">
              Buy AGLD with KES
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="mr-1 text-[14px] text-[#848e9c]">Supported</span>
              {["mPesa", "Apple Pay", "Visa", "Google Pay", "Card"].map((payment) => (
                <span key={payment} title={payment} aria-label={payment}>
                  <PaymentMark name={payment} />
                </span>
              ))}
            </div>

            <section aria-labelledby="hot-cryptos-title" className="mt-7 rounded-2xl border border-[#2b3139] px-6 pb-3 pt-6">
              <h2 id="hot-cryptos-title" className="mb-3 text-[14px] font-semibold">Hot Cryptos</h2>
              <div className="space-y-1">
                {hotCryptos.map((crypto) => (
                  <div key={crypto.symbol} className="grid h-[46px] grid-cols-[minmax(0,1fr)_112px_82px] items-center gap-3 text-[14px]">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: crypto.color }}>
                        {crypto.mark}
                      </span>
                      <span className="font-medium">{crypto.symbol}</span>
                    </div>
                    <span className="text-right tabular-nums">{crypto.price}</span>
                    <span className={`text-right font-medium tabular-nums ${crypto.change.startsWith("+") ? "text-[#0ecb81]" : "text-[#f6465d]"}`}>
                      {crypto.change}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </section>

          <section aria-label="Instant crypto purchase" className="pt-1">
            <p className="mb-3 text-[14px] font-semibold">Instant</p>
            <div className="relative space-y-[12px]">
              <div className="rounded-2xl bg-[#2b3139] px-5 py-[22px]">
                <label htmlFor="fiat-amount" className="text-[12px] text-[#848e9c]">From</label>
                <div className="mt-2 flex h-[32px] items-center justify-between gap-4">
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#16b765] text-[9px] font-bold text-[#181a20]">KSh</span>
                    <span className="text-[16px] font-medium">KES</span>
                    <svg aria-hidden="true" viewBox="0 0 12 8" className="h-2 w-2 text-[#848e9c]">
                      <path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <input
                    id="fiat-amount"
                    aria-label="Amount in Kenyan shillings"
                    type="number"
                    min="1200"
                    max="150000"
                    step="1"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    placeholder="1,200 - 150,000"
                    className="min-w-0 w-full bg-transparent text-right text-[22px] font-medium tabular-nums outline-none placeholder:text-[#848e9c] focus:placeholder:text-[#5e6673]"
                  />
                </div>
              </div>

              <div aria-hidden="true" className="absolute left-1/2 top-[84px] z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#181a20] bg-[#181a20] text-xl text-[#eaecef]">
                ↔
              </div>

              <div className="rounded-2xl bg-[#2b3139] px-5 py-[22px]">
                <label className="text-[12px] text-[#848e9c]">To</label>
                <div className="mt-2 flex h-[32px] items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-[10px] font-bold text-white">Loot</span>
                    <span className="text-[16px] font-medium">AGLD</span>
                    <svg aria-hidden="true" viewBox="0 0 12 8" className="h-2 w-2 text-[#848e9c]">
                      <path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <span className="text-[22px] font-medium tabular-nums text-[#848e9c]">0</span>
                </div>
              </div>
            </div>

            <button type="button" className="mt-4 flex min-h-[78px] w-full items-center gap-3 rounded-2xl border border-[#2b3139] px-4 text-left transition hover:border-[#474d57]">
              <PaymentMark name="mPesa" />
              <span className="min-w-0 flex-1">
                <span className="block text-[12px] text-[#848e9c]">Payment Method</span>
                <span className="mt-1 block text-[14px] font-medium">mPesa (Mobile Money)</span>
              </span>
              <span aria-hidden="true" className="text-2xl leading-none text-[#848e9c]">›</span>
            </button>

            <button
              type="button"
              onClick={() => setVerificationOpen(true)}
              className="mt-[50px] h-[54px] w-full rounded-lg bg-[#f0b90b] text-[18px] font-medium text-[#181a20] transition hover:bg-[#f8d12f]"
            >
              Buy AGLD
            </button>
            <p className="mt-3 text-center text-xs text-[#5e6673]">Demo only. No real payment or crypto purchase is processed.</p>
          </section>
        </div>
      </main>

      {verificationOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
          <section role="dialog" aria-modal="true" aria-labelledby="verification-title" className="w-full max-w-[350px] rounded-2xl bg-[#232a34] px-6 pb-[22px] pt-[34px] shadow-2xl">
            <h2 id="verification-title" className="sr-only">Identity verification required</h2>
            <div aria-hidden="true" className="mx-auto flex h-[74px] w-[74px] items-center justify-center rounded-full bg-[#f0b90b] text-[44px] font-semibold leading-none text-[#181a20]">!</div>
            <p className="mt-[24px] text-center text-[13px] leading-[22px]">
              Complete identity verification to access Binance products and services
            </p>
            <button
              type="button"
              onClick={() => router.push("/dashboard#account")}
              className="mt-[24px] h-[46px] w-full rounded-lg bg-[#f8d12f] text-[14px] font-semibold text-[#181a20] hover:bg-[#ffe066]"
            >
              Start Now
            </button>
            <button
              type="button"
              onClick={() => setVerificationOpen(false)}
              className="mt-[8px] h-[46px] w-full rounded-lg bg-[#343c48] text-[14px] font-semibold hover:bg-[#414a57]"
            >
              Cancel
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
