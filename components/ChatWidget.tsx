"use client";

import { useState, useEffect, useRef } from "react";

interface ChatMessage {
  type: "user" | "bot";
  content: string;
}

interface ChatInputs {
  tickets: number | null;
  minutes: number | null;
  wage: number | null;
  autoPct: number | null;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [inputs, setInputs] = useState<ChatInputs>({
    tickets: null,
    minutes: null,
    wage: null,
    autoPct: null,
  });
  const [results, setResults] = useState<{
    hoursSavedYr: number;
    costSavedYr: number;
  } | null>(null);
  const [email, setEmail] = useState("");
  const [showEmailInput, setShowEmailInput] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      question: "How many support tickets do you handle per month?",
      key: "tickets" as keyof ChatInputs,
      default: 1000,
    },
    {
      question: "On average, how many minutes does it take to resolve each ticket?",
      key: "minutes" as keyof ChatInputs,
      default: 10,
    },
    {
      question: "What is your agent's hourly cost in dollars?",
      key: "wage" as keyof ChatInputs,
      default: 25,
    },
    {
      question: "What percentage of tickets can be automated? (0-90%)",
      key: "autoPct" as keyof ChatInputs,
      default: 40,
    },
  ];

  useEffect(() => {
    if (isOpen && currentStep < steps.length) {
      setMessages([
        {
          type: "bot",
          content: steps[currentStep].question,
        },
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, currentStep]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, currentStep]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const handleInput = (value: string) => {
    const numValue = Number(value);
    if (isNaN(numValue) || numValue < 0) return;

    const step = steps[currentStep];
    const newInputs = { ...inputs, [step.key]: numValue };
    setInputs(newInputs);

    setMessages([
      ...messages,
      { type: "user", content: value },
      {
        type: "bot",
        content: `Got it! ${step.key === "tickets" ? value : step.key === "minutes" ? value + " minutes" : step.key === "wage" ? "$" + value : value + "%"}`,
      },
    ]);

    if (currentStep < steps.length - 1) {
      setTimeout(() => {
        setCurrentStep(currentStep + 1);
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            content: steps[currentStep + 1].question,
          },
        ]);
      }, 500);
    } else {
      calculateROI(newInputs);
    }
  };

  const calculateROI = async (finalInputs: ChatInputs) => {
    try {
      const response = await fetch("/api/roi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tickets: finalInputs.tickets || 0,
          minutes: finalInputs.minutes || 0,
          wage: finalInputs.wage || 0,
          autoPct: finalInputs.autoPct || 0,
        }),
      });

      const data = await response.json();
      setResults(data);

      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          content: `Great! Here are your results:\n\nAnnual hours saved: ${data.hoursSavedYr.toLocaleString()}\nAnnual cost saved: $${data.costSavedYr.toLocaleString()}`,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          content: "Sorry, there was an error calculating your ROI. Please try again.",
        },
      ]);
    }
  };

  const handleEmailSubmit = async () => {
    if (!email || !email.includes("@")) {
      setToast("Please enter a valid email address");
      setTimeout(() => setToast(null), 3000);
      return;
    }

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          inputs,
          results,
        }),
      });

      setToast("Summary sent! Check your email.");
      setShowEmailInput(false);
      setEmail("");
      setTimeout(() => setToast(null), 3000);
    } catch (error) {
      setToast("Error sending email. Please try again.");
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleBookDemo = () => {
    const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL;
    if (calendlyUrl) {
      window.open(calendlyUrl, "_blank", "noopener,noreferrer");
    }
  };

  const resetChat = () => {
    setCurrentStep(0);
    setInputs({ tickets: null, minutes: null, wage: null, autoPct: null });
    setResults(null);
    setMessages([
      {
        type: "bot",
        content: steps[0].question,
      },
    ]);
    setShowEmailInput(false);
    setEmail("");
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-pink-600 hover:bg-pink-700 text-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all z-50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
          aria-label="Open chat"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[90vw] sm:w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-slate-200">
          <div className="bg-slate-900 text-white px-4 py-3 rounded-t-2xl flex items-center justify-between">
            <h3 className="font-semibold">ROI Calculator Chat</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-slate-300 focus:outline-none focus:ring-2 focus:ring-white rounded"
              aria-label="Close chat"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${
                  msg.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-2 ${
                    msg.type === "user"
                      ? "bg-pink-600 text-white"
                      : "bg-slate-100 text-slate-900"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{msg.content}</p>
                </div>
              </div>
            ))}

            {results && (
              <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                <div>
                  <p className="text-xs text-slate-600 mb-1">
                    Annual hours saved
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900">
                    {results.hoursSavedYr.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 mb-1">
                    Annual cost saved
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900">
                    {formatCurrency(results.costSavedYr)}
                  </p>
                </div>
              </div>
            )}

            {results && !showEmailInput && (
              <div className="space-y-2">
                <button
                  onClick={() => setShowEmailInput(true)}
                  className="w-full px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Email me my summary
                </button>
                <button
                  onClick={handleBookDemo}
                  className="w-full px-4 py-2 border-2 border-pink-600 text-pink-600 hover:bg-pink-50 rounded-lg text-sm font-medium transition-colors"
                >
                  Book a 30-min demo
                </button>
                <button
                  onClick={resetChat}
                  className="w-full px-4 py-2 text-slate-600 hover:text-slate-900 text-sm transition-colors"
                >
                  Start over
                </button>
              </div>
            )}

            {showEmailInput && (
              <div className="space-y-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none text-sm"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleEmailSubmit}
                    className="flex-1 px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    Send
                  </button>
                  <button
                    onClick={() => {
                      setShowEmailInput(false);
                      setEmail("");
                    }}
                    className="px-4 py-2 text-slate-600 hover:text-slate-900 text-sm transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {currentStep < steps.length && !results && (
            <div className="border-t border-slate-200 p-4">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="number"
                  min="0"
                  placeholder={`Enter ${steps[currentStep].key === "tickets" ? "tickets" : steps[currentStep].key === "minutes" ? "minutes" : steps[currentStep].key === "wage" ? "dollars" : "percentage"}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleInput(e.currentTarget.value);
                      e.currentTarget.value = "";
                    }
                  }}
                  className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none text-sm"
                />
                <button
                  onClick={(e) => {
                    const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                    if (input?.value) {
                      handleInput(input.value);
                      input.value = "";
                    }
                  }}
                  className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Send
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {toast && (
        <div className="fixed bottom-24 right-6 bg-slate-900 text-white px-4 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          {toast}
        </div>
      )}
    </>
  );
}

