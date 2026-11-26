"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeSlot, setActiveSlot] = useState<number>(1);

  const slots = [1, 2, 3, 4];

  const handleSlotToggle = (slot: number) => {
    if (activeSlot === slot) {
      setIsPlaying((prev) => !prev);
    } else {
      setActiveSlot(slot);
      setIsPlaying(true);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero */}
      <section className="rounded-xl border border-border bg-card p-8 text-card-foreground shadow-sm sm:p-12">
        <span className="inline-block rounded-lg border border-border bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
          Music Streaming
        </span>
        <h1 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Stream every sound in <span className="text-primary">one place.</span>
        </h1>
        <p className="mt-4 max-w-xl text-base text-muted-foreground">
          Simple music streaming frontend styled with your theme tokens.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/signup"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
          >
            Sign Up
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-border bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:opacity-90"
          >
            Log In
          </Link>
          <Link
            href="/album/yonkagor"
            className="rounded-lg border border-border bg-muted px-6 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            Open Album
          </Link>
        </div>
      </section>

      {/* Stream Slots */}
      <section className="mt-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Featured</h2>
          <span className="text-xs font-semibold text-accent">Ready</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {slots.map((slot) => {
            const isSelected = activeSlot === slot;
            return (
              <div
                key={slot}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-colors ${
                  isSelected
                    ? "border-ring bg-muted text-foreground shadow-md"
                    : "border-border bg-card text-card-foreground hover:bg-muted"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="rounded-md border border-border bg-muted px-2 py-0.5 font-medium text-foreground">
                      Slot {slot}
                    </span>
                    <span>0:00</span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    Stream #{slot}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">Channel {slot}</p>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => handleSlotToggle(slot)}
                    className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
                  >
                    {isSelected && isPlaying ? "Pause" : "Play"}
                  </button>
                  <Link
                    href='/album/yonkagor'
                    className="block w-full rounded-lg border border-border bg-secondary px-4 py-2 text-center text-xs font-semibold text-secondary-foreground transition-colors hover:opacity-90"
                  >
                    Album View
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Player Bar */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-3.5 text-card-foreground shadow-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {isPlaying ? "Playing" : "Paused"}
          </p>
          <p className="text-sm font-semibold text-foreground">
            Stream #{activeSlot}{" "}
            <span className="text-muted-foreground">• Channel {activeSlot}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:opacity-90"
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}