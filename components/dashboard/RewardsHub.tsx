"use client";

import Link from "next/link";
import { useState } from "react";
import { AccountHeader } from "@components/dashboard/AccountHeader";
import { AccountSidebar } from "@components/dashboard/AccountSidebar";

type RewardsTab = "All Tasks" | "Campaigns" | "My Vouchers";
type TaskStatus = "Ongoing" | "Past";

const tasks = [
  {
    title: "Verify Identity to Get 20 USDT Trading Fee Rebate Voucher",
    reward: "20 USDT",
    detail: "Trading Fee Rebate Voucher",
    href: "/dashboard#account",
    category: "All Tasks",
  },
  {
    title: "Make your first demo trade",
    reward: "5 Points",
    detail: "Demo trading task",
    href: "/trade/BTCUSDT",
    category: "All Tasks",
  },
  {
    title: "Explore this week's rewards campaign",
    reward: "Up to 10 USDT",
    detail: "Campaign reward",
    href: "/markets",
    category: "Campaigns",
  },
];

export function RewardsHub() {
  const [activeTab, setActiveTab] = useState<RewardsTab>("All Tasks");
  const [taskStatus, setTaskStatus] = useState<TaskStatus>("Ongoing");
  const [historyOpen, setHistoryOpen] = useState(false);

  const visibleTasks = tasks.filter((task) => activeTab === "All Tasks" || task.category === activeTab);

  return (
    <div className="flex h-screen min-h-[600px] flex-col overflow-hidden bg-[#181a20] text-[#eaecef]">
      <AccountHeader />
      <div className="flex min-h-0 flex-1">
        <AccountSidebar activeSection="Rewards" />
        <main className="min-w-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1120px] px-5 pb-12 pt-7 sm:px-8 lg:px-9">
            <h1 className="text-xl font-semibold">Rewards Hub</h1>

            <section aria-label="Rewards points" className="mt-7 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="flex items-center gap-2 text-sm text-[#848e9c]">
                  My Points
                  <span title="Points are for this demo only." aria-label="Points are for this demo only." className="cursor-help text-base">ⓘ</span>
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <span className="text-5xl font-semibold leading-none">0</span>
                  <button
                    type="button"
                    disabled
                    title="You need points to redeem rewards."
                    className="mb-1 rounded bg-[#2b3139] px-2 py-1 text-xs text-[#848e9c] disabled:cursor-not-allowed"
                  >
                    ♙ Redeem your gift with points
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setHistoryOpen(true)}
                className="rounded-lg bg-[#2b3139] px-5 py-2.5 text-sm font-medium hover:bg-[#3b4149]"
              >
                History
              </button>
            </section>

            <section aria-labelledby="daily-streak-title" className="mt-5 rounded-2xl bg-[#232831] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <h2 id="daily-streak-title" className="font-semibold">Daily Streak</h2>
                <span aria-hidden="true" className="text-2xl text-[#848e9c]">›</span>
              </div>
              <div className="mt-4 grid gap-3 lg:grid-cols-[minmax(0,1.8fr)_minmax(250px,0.8fr)]">
                <div className="flex min-h-[124px] items-center justify-around gap-2 rounded-xl bg-[#2b3139] px-3 py-5">
                  {Array.from({ length: 7 }, (_, index) => {
                    const checkedIn = index < 5;
                    const currentDay = index === 4;
                    return (
                      <div key={index} className="flex flex-col items-center gap-2">
                        <span
                          aria-label={`Day ${index + 1}${currentDay ? ", today" : ""}: ${checkedIn ? "0 points" : "not reached"}`}
                          className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold ${
                            currentDay
                              ? "border-[#f0b90b] bg-[#f0b90b] text-[#181a20]"
                              : checkedIn
                                ? "border-[#f0b90b] text-[#f0b90b]"
                                : "border-[#3b4149] text-[#5e6673]"
                          }`}
                        >
                          {checkedIn ? "+0" : index + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <article className="flex min-h-[124px] flex-col justify-between rounded-xl bg-[#3b3b32] p-4">
                  <div>
                    <h3 className="text-sm font-semibold">Daily Convert trading ≥ $5 <span title="Demo task information" className="text-[#848e9c]">ⓘ</span></h3>
                    <p className="mt-1 text-xs text-[#848e9c]">+2 Points</p>
                  </div>
                  <Link href="/markets" className="mt-3 rounded-md bg-[#f0b90b] px-4 py-2 text-center text-sm font-medium text-[#181a20] hover:bg-[#f8d12f]">
                    Go
                  </Link>
                </article>
              </div>
            </section>

            <section aria-label="Rewards tasks" className="mt-12">
              <div className="flex flex-wrap gap-6 border-b border-[#2b3139]">
                {(["All Tasks", "Campaigns", "My Vouchers"] as RewardsTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    aria-current={activeTab === tab ? "page" : undefined}
                    className={`relative pb-3 text-sm transition hover:text-[#eaecef] ${
                      activeTab === tab
                        ? "font-semibold text-[#eaecef] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-[#f0b90b]"
                        : "text-[#848e9c]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {activeTab !== "My Vouchers" && (
                <div className="mt-5 flex gap-2">
                  {(["Ongoing", "Past"] as TaskStatus[]).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setTaskStatus(status)}
                      aria-pressed={taskStatus === status}
                      className={`rounded-md px-4 py-1.5 text-xs ${
                        taskStatus === status ? "bg-[#2b3139] text-[#eaecef]" : "text-[#848e9c] hover:text-[#eaecef]"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              )}

              {activeTab === "My Vouchers" ? (
                <div className="mt-4 rounded-xl border border-[#2b3139] px-5 py-12 text-center">
                  <div aria-hidden="true" className="text-3xl text-[#5e6673]">▤</div>
                  <p className="mt-3 text-sm text-[#848e9c]">No vouchers yet</p>
                  <p className="mt-1 text-xs text-[#5e6673]">Complete eligible tasks to earn demo rewards.</p>
                </div>
              ) : taskStatus === "Past" ? (
                <div className="mt-4 rounded-xl border border-[#2b3139] px-5 py-12 text-center text-sm text-[#848e9c]">
                  No past tasks
                </div>
              ) : visibleTasks.length > 0 ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleTasks.map((task) => (
                    <article key={task.title} className="flex min-h-[132px] gap-3 rounded-lg bg-[#232831] p-2">
                      <div className="flex w-[82px] shrink-0 flex-col items-center justify-center rounded-lg bg-[#3b3b32] px-2 text-center text-[#f0b90b]">
                        <span className="text-lg font-semibold">{task.reward}</span>
                        <span className="mt-1 text-[10px] leading-4">{task.detail}</span>
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-between py-1 pr-1">
                        <h3 className="text-xs font-medium leading-5">{task.title}</h3>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs text-[#848e9c]">◷ Demo task</span>
                          <Link href={task.href} className="rounded bg-[#f0b90b] px-4 py-1 text-xs font-medium text-[#181a20] hover:bg-[#f8d12f]">
                            Go
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-[#2b3139] px-5 py-12 text-center text-sm text-[#848e9c]">
                  No ongoing tasks
                </div>
              )}
              <p className="mt-5 text-xs text-[#5e6673]">Demo Rewards Hub: points, tasks, and rewards shown here have no real-world value.</p>
            </section>
          </div>
        </main>
      </div>

      {historyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setHistoryOpen(false);
        }}>
          <section role="dialog" aria-modal="true" aria-labelledby="rewards-history-title" className="w-full max-w-md rounded-2xl border border-[#3b4149] bg-[#232831] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 id="rewards-history-title" className="text-lg font-semibold">Rewards History</h2>
              <button type="button" aria-label="Close" onClick={() => setHistoryOpen(false)} className="rounded px-2 py-1 text-[#848e9c] hover:bg-[#3b4149] hover:text-[#eaecef]">✕</button>
            </div>
            <p className="py-12 text-center text-sm text-[#848e9c]">No rewards activity yet.</p>
            <p className="text-center text-xs text-[#5e6673]">This demo does not issue real points or vouchers.</p>
          </section>
        </div>
      )}
    </div>
  );
}
