"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AccountHeader } from "@components/dashboard/AccountHeader";

const currencies = [
  { code: "EUR", mark: "€", color: "#2775e9" },
  { code: "USD", mark: "$", color: "#26a17b" },
  { code: "GBP", mark: "£", color: "#6c5ce7" },
];

interface FiatDepositPageProps {
  initialCurrency: string;
}

export function FiatDepositPage({ initialCurrency }: FiatDepositPageProps) {
  const router = useRouter();
  const [currency, setCurrency] = useState(initialCurrency.toUpperCase());
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const [verificationOpen, setVerificationOpen] = useState(false);
  const selectedCurrency = currencies.find((item) => item.code === currency) ?? currencies[0];

  function chooseCurrency(code: string) {
    setCurrency(code);
    setCurrencyMenuOpen(false);
    router.push(`/fiat/deposit/${code}`);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#181a20] text-[#eaecef]">
      <AccountHeader />

      <nav aria-label="Fiat wallet navigation" className="shrink-0 border-b border-[#2b3139]">
        <div className="mx-auto flex h-[40px] max-w-[1182px] items-center justify-between px-5">
          <div className="flex h-full items-center gap-6 text-[14px]">
            <Link href="/buy-crypto" className="flex h-full items-center text-[#848e9c] transition hover:text-[#eaecef]">
              Buy &amp; Sell
            </Link>
            <Link href={`/fiat/deposit/${currency}`} aria-current="page" className="relative flex h-full items-center font-medium after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:bg-[#f0b90b]">
              Deposit
            </Link>
            <Link href="/assets" className="flex h-full items-center text-[#848e9c] transition hover:text-[#eaecef]">
              Withdraw
            </Link>
          </div>
          <div className="flex items-center gap-5 text-[14px] text-[#eaecef]">
            <Link href="/dashboard#orders" className="flex items-center gap-1.5 transition hover:text-[#f0b90b]">
              <span aria-hidden="true">▣</span> Orders
            </Link>
            <Link href="/markets" className="flex items-center gap-1.5 transition hover:text-[#f0b90b]">
              <span aria-hidden="true">⚒</span> Appeal
            </Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-[1182px] flex-1 px-5 pb-12 pt-6">
        <section aria-labelledby="deposit-title" className="w-full max-w-[534px]">
          <h1 id="deposit-title" className="text-[20px] font-semibold">Deposit {currency}</h1>

          <div className="mt-[46px]">
            <h2 className="text-[12px] font-medium">Currency</h2>
            <div className="mt-1 flex items-center gap-5">
              <span className="inline-flex h-[35px] items-center gap-1.5 rounded-lg bg-[#2b3139] px-4 text-[14px] font-semibold">
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-[13px] text-white" style={{ backgroundColor: selectedCurrency.color }}>
                  {selectedCurrency.mark}
                </span>
                {currency}
              </span>
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={currencyMenuOpen}
                  onClick={() => setCurrencyMenuOpen((open) => !open)}
                  className="flex items-center gap-1.5 rounded px-1 py-2 text-[14px] text-[#848e9c] transition hover:text-[#eaecef]"
                >
                  More
                  <svg aria-hidden="true" viewBox="0 0 12 8" className={`h-2 w-2 transition-transform ${currencyMenuOpen ? "rotate-180" : ""}`}>
                    <path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                  </svg>
                </button>
                {currencyMenuOpen && (
                  <div role="listbox" aria-label="Choose currency" className="absolute left-0 top-full z-20 mt-1 min-w-32 rounded-lg border border-[#3b4149] bg-[#232831] p-1 shadow-xl">
                    {currencies.filter((item) => item.code !== currency).map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={false}
                        onClick={() => chooseCurrency(item.code)}
                        className="flex w-full items-center gap-2 rounded px-3 py-2 text-left text-[14px] text-[#eaecef] hover:bg-[#343c48]"
                      >
                        <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full text-[12px] text-white" style={{ backgroundColor: item.color }}>
                          {item.mark}
                        </span>
                        {item.code}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-[32px]">
            <h2 className="text-[12px] font-medium">Pay With</h2>
            <button
              type="button"
              aria-pressed="true"
              className="mt-2 flex min-h-[122px] w-full items-start gap-3 rounded-xl border border-[#848e9c] px-4 py-5 text-left transition hover:border-[#eaecef]"
            >
              <span aria-hidden="true" className="mt-[1px] flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md bg-[#343c48] text-[#eaecef]">
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 9h18M6 15h5" />
                </svg>
              </span>
              <span>
                <span className="block text-[14px] font-medium">Card (VISA/Mastercard)</span>
                <span className="mt-3 block text-[12px] text-[#848e9c]">Powered by BPay</span>
                <span className="mt-2 flex gap-2 text-[10px]">
                  <span className="rounded bg-[#2b3139] px-1.5 py-0.5">3.6% to 4.1% fee</span>
                  <span className="rounded bg-[#2b3139] px-1.5 py-0.5">Real time</span>
                </span>
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setVerificationOpen(true)}
            className="mt-[58px] h-[51px] w-full rounded-lg bg-[#f0b90b] text-[16px] font-medium text-[#181a20] transition hover:bg-[#f8d12f]"
          >
            Continue
          </button>
          <div className="mt-[22px] h-px w-full bg-[#8d7100]" />
          <p className="mt-3 text-center text-[11px] text-[#5e6673]">Demo only. No real deposits are processed.</p>
        </section>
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
