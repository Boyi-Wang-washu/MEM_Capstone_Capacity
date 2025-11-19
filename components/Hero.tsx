"use client";

import { useRef } from "react";

interface HeroProps {
  onScrollToCalculator: () => void;
}

export default function Hero({ onScrollToCalculator }: HeroProps) {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || "#";

  const handleBookDemo = () => {
    if (calendlyUrl && calendlyUrl !== "#") {
      window.open(calendlyUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
                <span className="text-base sm:text-lg font-normal text-slate-600 block mb-2">
                  AI Support Automation
                </span>
                See your support savings in 60 seconds.
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
                No rip-and-replace. Just your numbers.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onScrollToCalculator}
                className="px-8 py-4 bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                Calculate my savings
              </button>
              <button
                onClick={handleBookDemo}
                className="px-8 py-4 border-2 border-pink-600 text-pink-600 hover:bg-pink-50 font-semibold rounded-lg transition-colors"
              >
                Book a demo
              </button>
            </div>
          </div>

          {/* Right: Visual Placeholder */}
          <div className="hidden lg:block">
            <div className="relative w-full h-[500px] bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-32 h-32 mx-auto bg-slate-300 rounded-full flex items-center justify-center">
                  <svg
                    className="w-16 h-16 text-slate-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <p className="text-slate-500 text-sm">Visual Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

