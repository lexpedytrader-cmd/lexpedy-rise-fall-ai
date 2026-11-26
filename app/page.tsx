"use client";

import { useState } from "react";

const pages = ["Dashboard", "Scanner", "Signals", "Risk", "Chart"];
const categories = ["Derived", "Forex", "Commodities", "Stocks & Indices"];
const intervals = ["1m", "2m", "5m", "10m", "15m", "30m", "1h"];

export default function Home() {
  const [page, setPage] = useState("Dashboard");
  const [auto, setAuto] = useState(false);
  const [selected, setSelected] = useState(["Derived"]);
  const [timeframe, setTimeframe] = useState("1m");
  const [score, setScore] = useState(70);

  function toggleCategory(category: string) {
    setSelected(prev =>
      prev.includes(category)
        ? prev.filter(item => item !== category)
        : [...prev, category]
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-4 pb-24">
      <header className="border-b border-slate-800 pb-4">
        <p className="text-cyan-400 text-sm">LEXPEDY AI</p>
        <h1 className="text-xl font-bold mt-1">RISE / FALL ANALYZER</h1>
        <p className="text-slate-400 text-sm mt-1">{page}</p>
      </header>

      <section className="mt-5 space-y-4">
        {page === "Dashboard" && (
          <>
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
              {["Markets scanned: 0", "Signals: 0", "Open contracts: 0", "Daily P/L: 0.00"].map(item => (
                <div key={item} className="bg-slate-900 p-4 rounded-xl border border-slate-800">{item}</div>
              ))}
            </div>
            <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
              <h2 className="font-bold">Signal Threshold</h2>
              <p className="text-cyan-400 text-2xl mt-2">{score}% minimum</p>
            </div>
          </>
        )}

        {page === "Scanner" && (
          <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-5">
            <h2 className="font-bold text-lg">Scanner Configuration</h2>

            <div>
              <p className="text-sm text-slate-400 mb-3">Market Categories</p>
              <div className="space-y-2">
                {categories.map(category => (
                  <button key={category} onClick={() => toggleCategory(category)}
                    className={`w-full text-left p-3 rounded-lg border ${
                      selected.includes(category)
                        ? "border-cyan-500 bg-cyan-950"
                        : "border-slate-700 bg-slate-800"
                    }`}>
                    {selected.includes(category) ? "☑ " : "☐ "}{category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-slate-400 mb-3">Analysis Timeframe</p>
              <div className="grid grid-cols-3 gap-2">
                {intervals.map(interval => (
                  <button key={interval} onClick={() => setTimeframe(interval)}
                    className={`p-3 rounded-lg ${
                      timeframe === interval ? "bg-cyan-600" : "bg-slate-800"
                    }`}>
                    {interval}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-slate-400 mb-2">Minimum Signal Score</p>
              <div className="flex gap-2">
                {[70, 75, 80, 85, 90].map(value => (
                  <button key={value} onClick={() => setScore(value)}
                    className={`flex-1 py-3 rounded-lg ${
                      score === value ? "bg-cyan-600" : "bg-slate-800"
                    }`}>
                    {value}
                  </button>
                ))}
              </div>
              <p className="text-cyan-400 mt-3 font-bold">{score}% minimum</p>
            </div>

            <div className="rounded-lg bg-slate-800 p-4 text-sm">
              <p>Selected categories: {selected.length}</p>
              <p className="mt-2">Timeframe: {timeframe}</p>
              <p className="mt-2">Threshold: {score}%</p>
              <p className="text-amber-400 mt-3">
                Configuration preview only. Scanner is not connected.
              </p>
            </div>
          </div>
        )}

        {page === "Signals" && (
          <div className="bg-slate-900 p-5 rounded-xl">
            <h2 className="font-bold text-lg">Signal Inbox</h2>
            <p className="text-slate-400 mt-3">No signals yet.</p>
          </div>
        )}

        {page === "Risk" && (
          <div className="bg-slate-900 p-5 rounded-xl space-y-4">
            <h2 className="font-bold text-lg">Risk Management</h2>
            <p>Stake per trade: Not configured</p>
            <p>Daily loss limit: Not configured</p>
            <p>Daily profit limit: Not configured</p>
            <p>Maximum open trades: Not configured</p>
            <p className="text-amber-400 text-sm">Risk settings are not active yet.</p>
          </div>
        )}

        {page === "Chart" && (
          <div className="bg-slate-900 p-5 rounded-xl">
            <h2 className="font-bold text-lg">Chart Workspace</h2>
            <div className="h-64 mt-4 border border-slate-700 rounded-xl flex items-center justify-center text-slate-500">
              Candlestick chart pending
            </div>
            <p className="mt-4">Timeframe: {timeframe}</p>
            <p className="text-slate-400 text-sm mt-2">Live market data not connected.</p>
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
