"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

// Named ErrorPage (not Error) so `instanceof Error` below refers to the global.
export default function ErrorPage({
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

  const digest =
    error instanceof Error && "digest" in error
      ? String(error.digest)
      : undefined;

  return (
    <Container className="flex flex-1 flex-col items-start justify-center gap-4 py-24">
      <h1 className="text-3xl font-semibold">Хуудсыг ачаалж чадсангүй</h1>
      <p className="max-w-[52ch] text-ink-soft">
        Гэнэтийн алдаа гарлаа. Дахин оролдоно уу, болохгүй бол түр хүлээгээд
        хуудсаа дахин нээнэ үү.
      </p>
      {digest && (
        <p className="text-sm text-ink-soft">Алдааны дугаар: {digest}</p>
      )}
      <Button onClick={() => retry()}>Дахин оролдох</Button>
    </Container>
  );
}
