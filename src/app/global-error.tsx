"use client"; // Error boundaries must be Client Components

// Replaces the root layout when it throws, so it renders its own <html>/<body>
// and imports global styles itself.
import { useEffect } from "react";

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
        <title>Алдаа гарлаа</title>
        <h1 className="text-3xl font-semibold">Сайтыг ачаалж чадсангүй</h1>
        <p className="max-w-[44ch] text-ink-soft">
          Гэнэтийн алдаа гарлаа. Дахин оролдоно уу.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="min-h-12 rounded-xl bg-sky px-5 font-medium text-paper"
        >
          Дахин оролдох
        </button>
      </body>
    </html>
  );
}
