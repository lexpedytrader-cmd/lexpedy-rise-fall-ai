"use client";

import { useState } from "react";

export default function Home() {
  const [auto, setAuto] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-5">
      <header className="border-b border-slate-800 pb-5">
        <p className="text-cyan-400 text-sm tracking-widest">LEXPEDY AI</p>
        <h1 className="text-2xl font-bold mt-2">RISE / FALL ANALYZER</h1>
        <p className="text-slate-400 text-sm mt-2">Trading intelligence dashboard</p>
      </header>

      <section className="mt-6 rounded-2xl bg-slate-900 border border-slate-800 p-5">
        <h2 className="font-bold text-lg">Bot Control</h2>
        <p className="text-slate-400 text-sm mt-2">
          Automatic trading
        </p>

        <button
          onClick={() => setAuto(!auto)}
          className={`mt-4 rounded-xl px-6 py-3 font-bold ${
            auto ? "bg-green-500 text-black" : "bg-slate-700 text-white"
          }`}
        >
          {auto ? "AUTO ON" : "AUTO OFF"}
        </button>

        <p className="text-xs text-amber-400 mt-3">
          Demo toggle only. No real trades.
        </p>
      </section>

      <section className="grid grid-cols-2 gap-3 mt-5">
        {[
          ["Markets scanned", "0"],
          ["Qualified signals", "0"],
          ["Open contracts", "0"],
          ["Daily profit/loss", "0.00"],
        ].map(([label, value]) => (
          <div key={label} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-xs">{label}</p>
            <p className="text-2xl font-bold mt-2">{value}</p>
          </div>
        ))}
      </section>

      <section className="mt-5 bg-slate-900 border border-slate-800 rounded-xl p-5">
        <h2 className="font-bold">Signal Threshold</h2>
        <p className="text-cyan-400 text-2xl font-bold mt-3">70% minimum</p>
        <p className="text-slate-400 text-sm mt-2">
          The analysis engine is not connected yet.
        </p>
      </section>

      <section className="mt-5 bg-slate-900 border border-slate-800 rounded-xl p-5">
        <h2 className="font-bold">System Status</h2>
        <div className="mt-4 space-y-3 text-sm">
          <p>🟡 Market scanner — Pending</p>
          <p>🟡 Deriv connection — Pending</p>
          <p>🟡 AI strategy engine — Pending</p>
          <p>🟡 Risk controller — Pending</p>
          <p>🟡 Notifications — Pending</p>
        </div>
      </section>

      <footer className="text-center text-slate-500 text-xs mt-8 pb-6">
        LEXPEDY AI · Development Prototype
      </footer>
    </main>
  );
}
