"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function AlbumPage() {
  const params = useParams<{ slug: string }>();
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState<number>(1);

  const formattedSlug =
    typeof params.slug === "string"
      ? params.slug
          .split("-")
          .filter(Boolean)
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(" ")
      : "Album";

  const rows = [1, 2, 3, 4];

  const handleSelectRow = (rowNumber: number) => {
    if (selectedRow === rowNumber) {
      setIsPlaying((prev) => !prev);
    } else {
      setSelectedRow(rowNumber);
      setIsPlaying(true);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <span className="mx-2 text-text-muted">/</span>
        <span className="text-text-primary">{formattedSlug}</span>
      </div>

      {/* Album Header */}
      <section className="grid gap-8 bg-card p-6 text-card-foreground shadow-sm sm:grid-cols-[220px_1fr] sm:p-8">
        <div className="flex aspect-square items-center justify-center bg-muted text-center">
          <img
                src="/yonkagor.jpg"
                alt="album cover"
                className="rounded-2xl h-full w-full object-cover"/>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              You'll be gone
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              You'll be gone
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Single • 17 Jan 2021 • 2 songs
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              131.4k Monthly Listeners
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
            <Link
              href="/signup"
              className="rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground transition-colors hover:opacity-90"
            >
              Save
            </Link>
          </div>
        </div>
      </section>

{/* Tracklist */}
      <section className="mt-10 rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm">
        <h2 className="text-lg font-bold text-foreground">Tracks</h2>

        <div className="mt-4 divide-y divide-border">
          {rows.map((rowNumber) => {
            const isActive = selectedRow === rowNumber;
            return (
              <div
                key={rowNumber}
                className={`flex items-center justify-between gap-4 rounded-lg px-3 py-3.5 transition-colors ${
                  isActive ? "bg-muted" : "hover:bg-muted/70"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`w-6 text-sm font-semibold ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {rowNumber}
                  </span>
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        isActive ? "text-primary" : "text-foreground"
                      }`}
                    >
                      Track {rowNumber}
                    </p>
                    <p className="text-xs text-muted-foreground">Artist</p>
                  </div>
                </div>

                  <div className="flex items-center gap-4">
                  <span className="text-xs text-muted-foreground">0:00</span>
                  <button
                    type="button"
                    onClick={() => handleSelectRow(rowNumber)}
                    className="rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground transition-colors hover:opacity-90"
                  >
                    {isActive && isPlaying ? "Pause" : "Play"}
                  </button>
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
            Track {selectedRow}{" "}
            <span className="text-muted-foreground">• You'll be  gone</span>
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