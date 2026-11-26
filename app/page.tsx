"use client";

import { useState } from "react";

const pages = ["Dashboard", "Scanner", "Signals", "Risk", "Chart"];

export default function Home() {
  const [page, setPage] = useState("Dashboard");
  const [auto, setAuto] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-4 pb-24">
      <header className="border-b border-slate-800 pb-4">
        <p className="text-cyan-400 text-sm">LEXPEDY AI</p>
        <h1 className="text-xl font-bold mt-1">RISE / FALL ANALYZER</h1>
        <p className="text-slate-400 text-sm mt-1">{page}</p>
      </header>

      <section className="mt-5">
        {page === "Dashboard" && (
          <div className="space-y-4">
            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">
              <h2 className="font-bold">Bot Control</h2>
              <button onClick={() => setAuto(!auto)}
                className={`mt-4 px-6 py-3 rounded-xl font-bold ${
                  auto ? "bg-green-500 text-black" : "bg-slate-700"
                }`}>
                {auto ? "AUTO ON" : "AUTO OFF"}
              </button>
              <p className="text-amber-400 text-xs mt-3">
                Demo only. No real trades.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {["Markets scanned: 0", "Signals: 0",
                "Open contracts: 0", "Daily P/L: 0.00"].map(item => (
                <div key={item} className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                  {item}
                </div>
              ))}
            </div>

            <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
              <h2 className="font-bold">Signal Threshold</h2>
              <p className="text-cyan-400 text-2xl mt-2">70% minimum</p>
            </div>
          </div>
        )}

        {page === "Scanner" && (
          <div className="bg-slate-900 p-5 rounded-xl">
            <h2 className="font-bold text-lg">Market Scanner</h2>
            <p className="text-slate-400 mt-3">Scanner not connected yet.</p>
            <p className="mt-4">Markets scanned: 0</p>
            <p className="mt-2">Qualified setups: 0</p>
          </div>
        )}

        {page === "Signals" && (
          <div className="bg-slate-900 p-5 rounded-xl">
            <h2 className="font-bold text-lg">Signal Inbox</h2>
            <p className="text-slate-400 mt-3">No signals yet.</p>
            <p className="text-sm mt-3">Qualified signals will appear here.</p>
          </div>
        )}

        {page === "Risk" && (
          <div className="bg-slate-900 p-5 rounded-xl space-y-4">
            <h2 className="font-bold text-lg">Risk Management</h2>
            <p>Stake per trade: Not configured</p>
            <p>Daily loss limit: Not configured</p>
            <p>Daily profit limit: Not configured</p>
            <p>Maximum open trades: Not configured</p>
            <p className="text-amber-400 text-sm">
              Risk settings are not active yet.
            </p>
          </div>
        )}

        {page === "Chart" && (
          <div className="bg-slate-900 p-5 rounded-xl">
            <h2 className="font-bold text-lg">Chart Workspace</h2>
            <div className="h-64 mt-4 border border-slate-700 rounded-xl flex items-center justify-center text-slate-500">
              Candlestick chart pending
            </div>
            <p className="mt-4">Timeframe: 1 minute</p>
            <p className="text-slate-400 text-sm mt-2">
              Live market data not connected.
            </p>
          </div>
        )}
      </section>

      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 p-2 grid grid-cols-5 gap-1">
        {pages.map(item => (
          <button key={item} onClick={() => setPage(item)}
            className={`text-xs py-3 rounded-lg ${
              page === item ? "bg-cyan-600 text-white" : "text-slate-400"
            }`}>
            {item}
          </button>
        ))}
      </nav>
    </main>
  );
}
