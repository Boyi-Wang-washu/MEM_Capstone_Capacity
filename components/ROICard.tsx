"use client";

import { useState, useEffect } from "react";
import { calcROI } from "@/lib/roi";

export default function ROICard() {
  const [tickets, setTickets] = useState(1000);
  const [minutes, setMinutes] = useState(10);
  const [wage, setWage] = useState(25);
  const [autoPct, setAutoPct] = useState(40);
  const [results, setResults] = useState<{
    hoursSavedYr: number;
    costSavedYr: number;
  } | null>(null);
  const [showDisclosure, setShowDisclosure] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);

  useEffect(() => {
    const result = calcROI({ tickets, minutes, wage, autoPct });
    setResults(result);
  }, [tickets, minutes, wage, autoPct]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section id="calculator" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              ROI Calculator
            </h2>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div>
                <label
                  htmlFor="tickets"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Tickets per month
                </label>
                <input
                  id="tickets"
                  type="number"
                  min="0"
                  value={tickets}
                  onChange={(e) => setTickets(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                />
              </div>

              <div>
                <label
                  htmlFor="minutes"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Minutes per ticket
                </label>
                <input
                  id="minutes"
                  type="number"
                  min="0"
                  max="240"
                  value={minutes}
                  onChange={(e) => setMinutes(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                />
              </div>

              <div>
                <label
                  htmlFor="wage"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Agent hourly cost ($)
                </label>
                <input
                  id="wage"
                  type="number"
                  min="0"
                  value={wage}
                  onChange={(e) => setWage(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                />
              </div>

              <div>
                <label
                  htmlFor="autoPct"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  % automatable (0–90)
                </label>
                <input
                  id="autoPct"
                  type="number"
                  min="0"
                  max="90"
                  value={autoPct}
                  onChange={(e) => setAutoPct(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                />
              </div>
            </div>

            {results && (
              <div className="bg-slate-50 rounded-xl p-6 mb-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-slate-600 mb-2">
                      Annual hours saved
                    </p>
                    <p className="text-3xl md:text-4xl font-extrabold text-slate-900">
                      {results.hoursSavedYr.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-2">
                      Annual cost saved
                    </p>
                    <p className="text-3xl md:text-4xl font-extrabold text-slate-900">
                      {formatCurrency(results.costSavedYr)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="border-t border-slate-200 pt-6">
              <button
                onClick={() => setShowDisclosure(!showDisclosure)}
                className="text-sm text-pink-600 hover:text-pink-700 font-medium flex items-center gap-2"
              >
                {showDisclosure ? "Hide" : "Show"} how we calculate
                <svg
                  className={`w-4 h-4 transition-transform ${
                    showDisclosure ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {showDisclosure && (
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  We multiply your ticket volume by handle time to estimate
                  total hours, then apply your automation %. Savings are hours
                  avoided × hourly cost. Defaults are conservative.
                </p>
              )}
            </div>

            <div className="border-t border-slate-200 pt-6 mt-6">
              <button
                onClick={() => setShowFAQ(!showFAQ)}
                className="text-sm text-pink-600 hover:text-pink-700 font-medium flex items-center gap-2"
              >
                {showFAQ ? "Hide" : "Show"} FAQ
                <svg
                  className={`w-4 h-4 transition-transform ${
                    showFAQ ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {showFAQ && (
                <div className="mt-4 space-y-4 text-sm text-slate-600">
                  <div>
                    <p className="font-medium text-slate-900 mb-1">
                      What is the automation percentage?
                    </p>
                    <p>
                      This represents the percentage of tickets that can be
                      automatically resolved without human intervention.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 mb-1">
                      Are these savings guaranteed?
                    </p>
                    <p>
                      These are estimates based on your inputs. Actual savings
                      may vary based on implementation and other factors.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 mb-1">
                      How accurate is this calculator?
                    </p>
                    <p>
                      The calculator uses conservative defaults and standard
                      industry assumptions. For a detailed analysis, please
                      book a demo.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

