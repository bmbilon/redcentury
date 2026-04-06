"use client";

import { useState, FormEvent } from "react";

interface Props {
  location: string;
}

export function WaitlistForm({ location }: Props) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          first_name: name || null,
          city: city || null,
          source: location,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setStatus("success");
      setMessage("You\u2019re on the list. We\u2019ll be in touch.");
      setEmail("");
      setName("");
      setCity("");
    } catch (err) {
      setStatus("error");
      setMessage(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-center justify-center gap-2 text-[var(--color-red)]">
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
        <span className="text-sm">{message}</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto">
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="First name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-none px-4 py-3 text-sm text-white placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-red)] transition-colors"
          />
          <input
            type="text"
            placeholder="City (optional)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-none px-4 py-3 text-sm text-white placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-red)] transition-colors"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            required
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-[2] bg-white/5 border border-white/10 rounded-none px-4 py-3 text-sm text-white placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-red)] transition-colors"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="bg-[var(--color-red)] hover:bg-[var(--color-red-dark)] disabled:opacity-50 text-white text-sm font-medium uppercase tracking-widest px-6 py-3 transition-colors"
          >
            {status === "loading" ? "..." : "Join"}
          </button>
        </div>
      </div>
      {status === "error" && (
        <p className="text-[var(--color-red-light)] text-xs mt-3">{message}</p>
      )}
    </form>
  );
}

