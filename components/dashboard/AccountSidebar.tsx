"use client";

import Link from "next/link";
import { useState } from "react";

interface AccountSidebarProps {
  activeSection: "Dashboard" | "Assets" | "Rewards";
  activeAssetView?: string;
}

type SidebarIconName = "dashboard" | "assets" | "orders" | "rewards" | "referral" | "account" | "subaccounts" | "settings";

const mainItems: { label: string; icon: SidebarIconName; href: string; expandable?: boolean }[] = [
  { label: "Dashboard", icon: "dashboard", href: "/dashboard" },
  { label: "Orders", icon: "orders", href: "/dashboard#orders", expandable: true },
  { label: "Rewards Hub", icon: "rewards", href: "/rewards" },
  { label: "Referral", icon: "referral", href: "/dashboard#referral" },
  { label: "Account", icon: "account", href: "/dashboard#account", expandable: true },
  { label: "Sub Accounts", icon: "subaccounts", href: "/dashboard#subaccounts" },
  { label: "Settings", icon: "settings", href: "/dashboard#settings" },
];

const assetViews = [
  { label: "Overview", value: "overview" },
  { label: "Spot", value: "spot" },
  { label: "Margin", value: "margin" },
  { label: "Third-Party Wallet", value: "third-party" },
];

function SidebarIcon({ name }: { name: SidebarIconName }) {
  const common = {
    "aria-hidden": true as const,
    className: "h-[20px] w-[20px] shrink-0",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "dashboard":
      return <svg {...common}><path d="M3.5 10 12 3l8.5 7v10.5h-17V10Z" /><path d="M9 20.5v-7h6v7" /></svg>;
    case "assets":
      return <svg {...common}><path d="M4 5.5h15a1.5 1.5 0 0 1 1.5 1.5v12H3.5v-15A2 2 0 0 1 5.5 2h13" /><path d="M15.5 11h5v4h-5a2 2 0 0 1 0-4Z" /><path d="M16.8 13h.1" /></svg>;
    case "orders":
      return <svg {...common}><path d="M4 3.5h11l4 4v7" /><path d="M15 3.5v4h4M7 10h8M7 13h6" /><circle cx="17.5" cy="17.5" r="4" /><path d="M17.5 15.5v2l1.2.8" /></svg>;
    case "rewards":
      return <svg {...common}><path d="M3 7.5h18v3a2.5 2.5 0 0 0 0 5v3H3v-3a2.5 2.5 0 0 0 0-5v-3Z" /><path d="m12 9.5 1.1 2.1 2.4.3-1.8 1.7.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.8-1.7 2.4-.3L12 9.5Z" /></svg>;
    case "referral":
      return <svg {...common}><circle cx="9" cy="7" r="3.5" /><path d="M3.5 20v-1.5A5.5 5.5 0 0 1 9 13h1M17 13v7M13.5 16.5h7" /></svg>;
    case "account":
      return <svg {...common}><circle cx="12" cy="7.5" r="3.5" /><path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2" /></svg>;
    case "subaccounts":
      return <svg {...common}><circle cx="8" cy="7" r="3.5" /><path d="M2.5 21v-2A5.5 5.5 0 0 1 8 13.5h1.5M14 7h7M14 11h7M14 15h7M14 19h7" /></svg>;
    case "settings":
      return <svg {...common}><path d="m12 2.8 8.2 4.7v9.1L12 21.3l-8.2-4.7V7.5L12 2.8Z" /><circle cx="12" cy="12" r="2.8" /></svg>;
  }
}

export function AccountSidebar({ activeSection, activeAssetView = "overview" }: AccountSidebarProps) {
  const [assetsOpen, setAssetsOpen] = useState(activeSection === "Assets");

  return (
    <aside className="hidden w-[298px] shrink-0 border-r border-[#2b3139] bg-[#181a20] pt-[25px] md:block">
      <nav className="space-y-1 pr-0" aria-label="Account navigation">
        {mainItems.filter((item) => item.label === "Dashboard").map((item) => (
          <Link
            key={item.label}
            href={item.href}
            aria-current={activeSection === "Dashboard" ? "page" : undefined}
            className={`mb-[8px] flex h-[58px] items-center gap-[14px] rounded-r-xl px-[28px] text-[16px] transition hover:bg-[#232831] ${
              activeSection === "Dashboard" ? "bg-[#2b3139] font-semibold text-[#eaecef]" : "text-[#848e9c] hover:text-[#eaecef]"
            }`}
          >
            <SidebarIcon name={item.icon} />
            <span>{item.label}</span>
          </Link>
        ))}

        <div>
          <button
            type="button"
            aria-expanded={assetsOpen}
            onClick={() => setAssetsOpen((open) => !open)}
            className={`flex h-[63px] w-full items-center gap-[14px] rounded-r-xl px-[28px] text-left text-[16px] transition hover:bg-[#232831] ${
              activeSection === "Assets" ? "font-medium text-[#eaecef]" : "text-[#848e9c] hover:text-[#eaecef]"
            }`}
          >
            <SidebarIcon name="assets" />
            <span>Assets</span>
            <svg aria-hidden="true" viewBox="0 0 12 8" className={`ml-auto h-[10px] w-[10px] text-[#848e9c] transition-transform ${assetsOpen ? "rotate-180" : ""}`}>
              <path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          </button>
          {assetsOpen && (
            <div className="space-y-1 pb-2">
              {assetViews.map((view) => (
                <Link
                  key={view.value}
                  href={view.value === "overview" ? "/assets" : `/assets?view=${view.value}`}
                  aria-current={activeSection === "Assets" && activeAssetView === view.value ? "page" : undefined}
                  className={`flex min-h-[48px] items-center rounded-r-xl pl-[62px] pr-5 text-[14px] transition hover:bg-[#232831] ${
                    activeSection === "Assets" && activeAssetView === view.value
                      ? "bg-[#2b3139] font-semibold text-[#eaecef]"
                      : "text-[#848e9c] hover:text-[#eaecef]"
                  }`}
                >
                  {view.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {mainItems.filter((item) => item.label !== "Dashboard").map((item) => (
          <Link
            key={item.label}
            href={item.href}
            aria-current={activeSection === "Rewards" && item.label === "Rewards Hub" ? "page" : undefined}
            className={`flex h-[64px] items-center gap-[14px] rounded-r-xl px-[28px] text-[16px] transition hover:bg-[#232831] hover:text-[#eaecef] ${
              activeSection === "Rewards" && item.label === "Rewards Hub"
                ? "bg-[#2b3139] font-medium text-[#eaecef]"
                : "text-[#848e9c]"
            }`}
          >
            <SidebarIcon name={item.icon} />
            <span>{item.label}</span>
            {item.expandable && (
              <svg aria-hidden="true" viewBox="0 0 12 8" className="ml-auto h-[10px] w-[10px] text-[#848e9c]">
                <path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            )}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
