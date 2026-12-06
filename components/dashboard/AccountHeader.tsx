"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuthStore } from "@stores/useAuthStore";

type MenuName = "Trade" | "Futures" | "TradFi" | "Earn" | "Square" | "Institutional" | "AI & More";
type HeaderIconName = "search" | "deposit" | "account" | "wallet" | "messages" | "download" | "language" | "theme";

function HeaderIcon({ name }: { name: HeaderIconName }) {
  const common = {
    "aria-hidden": true as const,
    className: "h-6 w-6",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "search":
      return <svg {...common}><circle cx="10.8" cy="10.8" r="7.2" /><path d="m16.2 16.2 4.3 4.3" /></svg>;
    case "deposit":
      return <svg {...common} className="h-4 w-4"><path d="M12 3v11m-4-4 4 4 4-4M4 17v3h16v-3" /></svg>;
    case "account":
      return <svg {...common}><circle cx="12" cy="12" r="9.5" /><circle cx="12" cy="9" r="3" /><path d="M6.5 19c.9-2.7 2.8-4 5.5-4s4.6 1.3 5.5 4" /></svg>;
    case "wallet":
      return <svg {...common}><path d="M4.5 6.5h15a1.5 1.5 0 0 1 1.5 1.5v11H3V5a2 2 0 0 1 2-2h14" /><path d="M16 11h5v4h-5a2 2 0 0 1 0-4Z" /><path d="M17 13h.01" /></svg>;
    case "messages":
      return <svg {...common}><path d="M4 4.5h16v12H9l-5 3v-15Z" /><path d="M8 9h8M8 12.5h5" /><circle cx="20" cy="4" r="2" fill="#f0b90b" stroke="none" /></svg>;
    case "download":
      return <svg {...common}><path d="M12 3v11m-4-4 4 4 4-4M4 17v4h16v-4" /><path d="M18 3h3" /></svg>;
    case "language":
      return <svg {...common}><circle cx="12" cy="12" r="9.5" /><path d="M2.8 12h18.4M12 2.5a15 15 0 0 1 0 19M12 2.5a15 15 0 0 0 0 19" /></svg>;
    case "theme":
      return <svg {...common}><path d="M20.5 15.5A8.8 8.8 0 0 1 8.5 3.5 9.5 9.5 0 1 0 20.5 15.5Z" /></svg>;
  }
}

const dropdowns: Record<MenuName, { title: string; items: { icon: string; title: string; description: string; href: string; badge?: string }[] }[]> = {
  Trade: [
    {
      title: "Basic",
      items: [
        { icon: "◉", title: "Spot", description: "Trade spot markets with advanced tools", href: "/trade/BTCUSDT" },
        { icon: "⚒", title: "Margin", description: "Trade with leverage in demo mode", href: "/trade/BTCUSDT" },
        { icon: "♧", title: "P2P", description: "Explore peer-to-peer markets", href: "/markets" },
        { icon: "◆", title: "Convert & Block Trade", description: "Convert assets at any size", href: "/markets" },
        { icon: "🎮", title: "Demo Trading", description: "Practice with virtual funds", href: "/trade/BTCUSDT" },
      ],
    },
    {
      title: "Advanced",
      items: [
        { icon: "▣", title: "DEX", badge: "Beta", description: "Explore on-chain markets", href: "/markets" },
        { icon: "◉", title: "Alpha", description: "Discover emerging tokens", href: "/markets" },
        { icon: "♙", title: "Prediction", badge: "New", description: "Explore prediction markets", href: "/markets" },
        { icon: "▦", title: "Trading Bots", description: "Explore automated strategies", href: "/trade/BTCUSDT" },
        { icon: "♧", title: "Copy Trading", description: "Explore copy trading", href: "/markets" },
        { icon: "⊕", title: "APIs", description: "Connect with market data", href: "/markets" },
      ],
    },
  ],
  Futures: [
    {
      title: "Futures markets",
      items: [
        { icon: "↗", title: "USDⓈ-M Futures", description: "Trade USDT-margined contracts", href: "/trade/BTCUSDT" },
        { icon: "◈", title: "COIN-M Futures", description: "Explore coin-margined contracts", href: "/trade/BTCUSDT" },
        { icon: "◇", title: "Options", description: "Explore crypto options", href: "/trade/BTCUSDT" },
        { icon: "▦", title: "Futures Grid", description: "Automate a futures strategy", href: "/trade/BTCUSDT" },
      ],
    },
  ],
  TradFi: [
    {
      title: "Traditional markets",
      items: [
        { icon: "▥", title: "Tokenized Stocks", badge: "New", description: "Explore stock market tokens", href: "/markets" },
        { icon: "◉", title: "Commodities", description: "Browse commodity-linked markets", href: "/markets" },
        { icon: "◈", title: "Market Overview", description: "View all demo market listings", href: "/markets" },
      ],
    },
  ],
  Earn: [
    {
      title: "Grow your assets",
      items: [
        { icon: "◉", title: "Simple Earn", description: "Explore flexible and locked products", href: "/markets" },
        { icon: "◇", title: "ETH Staking", description: "Learn about staking options", href: "/markets" },
        { icon: "↔", title: "Dual Investment", description: "Explore structured products", href: "/markets" },
        { icon: "▦", title: "Auto-Invest", description: "Build a recurring investment plan", href: "/markets" },
      ],
    },
  ],
  Square: [
    {
      title: "Discover",
      items: [
        { icon: "♧", title: "Community", description: "Explore crypto conversations", href: "/markets" },
        { icon: "▶", title: "Live", description: "Browse live market content", href: "/markets" },
        { icon: "▤", title: "News", description: "Keep up with market updates", href: "/markets" },
        { icon: "◈", title: "Research", description: "Explore digital asset insights", href: "/markets" },
      ],
    },
  ],
  Institutional: [
    {
      title: "Institutional",
      items: [
        { icon: "▣", title: "Institutional Services", description: "Explore digital asset solutions for institutions", href: "/markets" },
        { icon: "◈", title: "VIP Program", description: "Discover account services and benefits", href: "/dashboard" },
      ],
    },
  ],
  "AI & More": [
    {
      title: "Explore more",
      items: [
        { icon: "✦", title: "AI Tools", description: "Explore tools for digital asset markets", href: "/markets" },
        { icon: "▤", title: "More Services", description: "Browse products and services", href: "/markets" },
      ],
    },
  ],
};

export function AccountHeader() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const [openMenu, setOpenMenu] = useState<MenuName | null>(null);
  const [menuLeft, setMenuLeft] = useState(180);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!openMenu) return;

    function handlePointerDown(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenMenu(null);
    }

    function repositionMenu() {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const width = Math.min(760, window.innerWidth - 32);
      setMenuLeft(Math.max(16, Math.min(trigger.getBoundingClientRect().left, window.innerWidth - width - 16)));
    }

    repositionMenu();
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", repositionMenu);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", repositionMenu);
    };
  }, [openMenu]);

  function toggleMenu(name: MenuName, button: HTMLButtonElement) {
    if (openMenu === name) {
      setOpenMenu(null);
      return;
    }
    triggerRef.current = button;
    const width = Math.min(760, window.innerWidth - 32);
    setMenuLeft(Math.max(16, Math.min(button.getBoundingClientRect().left, window.innerWidth - width - 16)));
    setOpenMenu(name);
  }

  function signOut() {
    logout();
    router.push("/");
  }

  return (
    <header ref={headerRef} className="relative z-30 flex h-[74px] shrink-0 items-center justify-between border-b border-[#2b3139] bg-[#181a20] px-5 xl:px-7">
      <div className="flex min-w-0 items-center gap-5 xl:gap-7">
        <Link href="/dashboard" aria-label="Binance home" className="flex shrink-0 items-center gap-1.5 text-[#f0b90b]">
          <svg aria-hidden="true" viewBox="0 0 32 32" className="h-7 w-7">
            <path fill="currentColor" d="m16 1.5 4.7 4.7-4.7 4.7-4.7-4.7L16 1.5Zm-9.8 9.8 4.7 4.7-4.7 4.7L1.5 16l4.7-4.7Zm19.6 0 4.7 4.7-4.7 4.7-4.7-4.7 4.7-4.7ZM16 21.1l4.7 4.7-4.7 4.7-4.7-4.7 4.7-4.7Zm0-10.3 5.2 5.2-5.2 5.2-5.2-5.2 5.2-5.2Z" />
          </svg>
          <span className="text-[21px] font-bold tracking-[0.04em]">BINANCE</span>
        </Link>
        <nav className="hidden min-w-0 items-center gap-3 text-[14px] font-medium text-[#eaecef] min-[1280px]:gap-4 min-[1536px]:gap-6 lg:flex">
          <Link href="/buy-crypto" className="whitespace-nowrap transition hover:text-[#f0b90b]">Buy Crypto</Link>
          <Link href="/markets" className="transition hover:text-[#f0b90b]">Markets</Link>
          {(["Trade", "Futures", "TradFi", "Earn", "Square", "Institutional", "AI & More"] as MenuName[]).map((name) => (
            <button
              key={name}
              ref={openMenu === name ? triggerRef : null}
              type="button"
              aria-expanded={openMenu === name}
              aria-haspopup="menu"
              onClick={(event) => toggleMenu(name, event.currentTarget)}
              className={`${["Earn", "Square", "Institutional"].includes(name) ? "hidden min-[1280px]:flex" : ""} ${name === "AI & More" ? "hidden min-[1360px]:flex" : ""} flex items-center gap-1 whitespace-nowrap transition hover:text-[#f0b90b] ${openMenu === name ? "text-[#f0b90b]" : ""}`}
            >
              {name === "TradFi" ? (
                <>
                  TradFi <span className="rounded bg-[#f0b90b] px-1 text-[10px] leading-[15px] text-[#181a20]">New</span>
                </>
              ) : name}
              <svg aria-hidden="true" viewBox="0 0 12 8" className={`h-2 w-2 shrink-0 transition-transform ${openMenu === name ? "rotate-180" : ""}`}>
                <path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </button>
          ))}
        </nav>
      </div>
      <div className="ml-3 flex shrink-0 items-center gap-2 text-[#eaecef] sm:gap-3">
        <button type="button" aria-label="Search" className="rounded p-1.5 transition hover:bg-[#2b3139] sm:p-2">
          <HeaderIcon name="search" />
        </button>
        <Link href="/fiat/deposit/EUR" className="flex items-center gap-1.5 rounded bg-[#f0b90b] px-3 py-2 text-sm font-medium text-[#181a20] transition hover:bg-[#f8d12f] sm:px-4">
          <HeaderIcon name="deposit" />
          <span>Deposit</span>
        </Link>
        <button type="button" aria-label="Account — log out" title="Log out" onClick={signOut} className="rounded p-1.5 transition hover:bg-[#2b3139] sm:p-2">
          <HeaderIcon name="account" />
        </button>
        <Link aria-label="Wallet" title="Assets" href="/assets" className="rounded p-1.5 transition hover:bg-[#2b3139] sm:p-2">
          <HeaderIcon name="wallet" />
        </Link>
        <button type="button" aria-label="Messages" className="rounded p-1.5 transition hover:bg-[#2b3139] sm:p-2">
          <HeaderIcon name="messages" />
        </button>
        <button type="button" aria-label="Download" className="rounded p-1.5 transition hover:bg-[#2b3139] sm:p-2">
          <HeaderIcon name="download" />
        </button>
        <button type="button" aria-label="Language" className="hidden rounded p-1.5 transition hover:bg-[#2b3139] sm:block sm:p-2">
          <HeaderIcon name="language" />
        </button>
        <button type="button" aria-label="Theme" className="hidden rounded p-1.5 transition hover:bg-[#2b3139] sm:block sm:p-2">
          <HeaderIcon name="theme" />
        </button>
      </div>
      {openMenu && (
        <div
          role="menu"
          aria-label={`${openMenu} menu`}
          className="absolute top-full z-50 grid max-h-[calc(100vh-84px)] w-[min(760px,calc(100vw-32px))] grid-cols-1 gap-6 overflow-y-auto rounded-xl border border-[#3b4149] bg-[#2b3139] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] sm:grid-cols-2 sm:gap-10 sm:p-6"
          style={{ left: menuLeft }}
        >
          {dropdowns[openMenu].map((column) => (
            <section key={column.title} aria-label={column.title}>
              <h2 className="mb-4 text-sm font-medium text-[#848e9c]">{column.title}</h2>
              <div className="space-y-1">
                {column.items.map((item) => (
                  <Link
                    key={item.title}
                    role="menuitem"
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="flex min-h-[68px] items-center gap-3 rounded-lg px-3 py-2.5 transition hover:bg-[#3a424d]"
                  >
                    <span className="w-7 shrink-0 text-center text-xl text-[#eaecef]">{item.icon}</span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-[#eaecef]">
                        {item.title}
                        {item.badge && (
                          <span className="rounded bg-[#f0b90b] px-1.5 py-0.5 text-[10px] font-medium text-[#181a20]">{item.badge}</span>
                        )}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-[#848e9c]">{item.description}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </header>
  );
}
