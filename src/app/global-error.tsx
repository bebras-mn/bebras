"use client"; // Error boundaries must be Client Components

// Replaces the root layout when it throws, so it renders its own <html>/<body>
// and imports global styles itself.
import { useEffect } from "react";

import general from "@/content/cms/general.json";

import "./globals.css";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // Replace with your error reporting service.
    console.error(error);
  }, [error]);

  return (
    <html lang="mn">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <title>{general.error.siteTab}</title>
        <h1 className="text-3xl font-semibold">{general.error.siteTitle}</h1>
        <p className="max-w-[44ch] text-ink-soft">{general.error.siteText}</p>
        <button
          type="button"
          onClick={() => retry()}
          className="min-h-12 rounded-xl bg-sky px-5 font-medium text-paper"
        >
          {general.error.retry}
        </button>
      </body>
    </html>
  );
}
