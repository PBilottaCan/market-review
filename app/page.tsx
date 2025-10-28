"use client";

import { useState } from "react";

export default function MarketplaceNotesBoard() {
  // each block gets its own piece of state
  const [block1, setBlock1] = useState("");
  const [block2, setBlock2] = useState("");
  const [block3, setBlock3] = useState("");
  const [block4, setBlock4] = useState("");

  return (
    <main className="min-h-screen bg-zinc-100 text-zinc-900 flex flex-col items-center p-6">
      <section className="w-full max-w-6xl space-y-6">
        {/* Header */}
        <header className="flex items-start justify-between">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold text-zinc-900">
              Marketplace Review Notes
            </h1>
            <p className="text-sm text-zinc-600">
              Use these blocks to capture quick feedback. Nothing is saved
              yet — local only.
            </p>
          </div>
          <div className="text-[10px] text-zinc-400">
            v0.1 internal
          </div>
        </header>

        {/* 4-block grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Block 1 */}
          <div className="bg-white rounded-2xl shadow border border-zinc-200 p-5 flex flex-col">
            <div className="flex items-center justify-between pb-3">
              <h2 className="text-sm font-semibold text-zinc-800">
                Block 1: Strengths / What’s Working
              </h2>
              <span className="text-[10px] text-zinc-400">
                Public signal
              </span>
            </div>

            <textarea
              className="flex-1 w-full rounded-lg border border-zinc-300 bg-zinc-50 p-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:bg-white resize-none min-h-[140px]"
              placeholder="Example: Merchants say setup was fast; retention is strong; low support volume..."
              value={block1}
              onChange={(e) => setBlock1(e.target.value)}
            />

            <div className="pt-3 text-[10px] text-zinc-400 text-right">
              {block1.length} chars
            </div>
          </div>

          {/* Block 2 */}
          <div className="bg-white rounded-2xl shadow border border-zinc-200 p-5 flex flex-col">
            <div className="flex items-center justify-between pb-3">
              <h2 className="text-sm font-semibold text-zinc-800">
                Block 2: Risks / Issues
              </h2>
              <span className="text-[10px] text-zinc-400">
                Watch list
              </span>
            </div>

            <textarea
              className="flex-1 w-full rounded-lg border border-zinc-300 bg-zinc-50 p-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:bg-white resize-none min-h-[140px]"
              placeholder="Example: High support tickets around checkout. Complaints: slows cart load..."
              value={block2}
              onChange={(e) => setBlock2(e.target.value)}
            />

            <div className="pt-3 text-[10px] text-zinc-400 text-right">
              {block2.length} chars
            </div>
          </div>

          {/* Block 3 */}
          <div className="bg-white rounded-2xl shadow border border-zinc-200 p-5 flex flex-col">
            <div className="flex items-center justify-between pb-3">
              <h2 className="text-sm font-semibold text-zinc-800">
                Block 3: Actions / Next Steps
              </h2>
              <span className="text-[10px] text-zinc-400">
                Owner needed
              </span>
            </div>

            <textarea
              className="flex-1 w-full rounded-lg border border-zinc-300 bg-zinc-50 p-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:bg-white resize-none min-h-[140px]"
              placeholder="Example: Partner team to review SLA. Request performance fixes before surfacing app in search..."
              value={block3}
              onChange={(e) => setBlock3(e.target.value)}
            />

            <div className="pt-3 text-[10px] text-zinc-400 text-right">
              {block3.length} chars
            </div>
          </div>

          {/* Block 4 */}
          <div className="bg-white rounded-2xl shadow border border-zinc-200 p-5 flex flex-col">
            <div className="flex items-center justify-between pb-3">
              <h2 className="text-sm font-semibold text-zinc-800">
                Block 4: Decision / Recommendation
              </h2>
              <span className="text-[10px] text-zinc-400">
                Exec summary
              </span>
            </div>

            <textarea
              className="flex-1 w-full rounded-lg border border-zinc-300 bg-zinc-50 p-3 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:bg-white resize-none min-h-[140px]"
              placeholder="Example: APPROVE for listing but with warnings. Do not feature on homepage yet."
              value={block4}
              onChange={(e) => setBlock4(e.target.value)}
            />

            <div className="pt-3 text-[10px] text-zinc-400 text-right">
              {block4.length} chars
            </div>
          </div>
        </div>

        {/* Footer / meta */}
        <footer className="text-[10px] text-zinc-400 text-center pt-4">
          This layout could be embedded as a Shopify Admin block:
          each text area is reviewer feedback captured at review time,
          before an app is approved or featured.
        </footer>
      </section>
    </main>
  );
}
