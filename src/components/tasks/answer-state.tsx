"use client";

import { createContext, type ReactNode, use, useState } from "react";

/**
 * Whether the student has answered the task on this page. The answer and its
 * explanation open only after an answer is checked (WP2.4 WEB-IN05).
 */
const Answered = createContext<{
  answered: boolean;
  markAnswered: () => void;
} | null>(null);

export function AnswerProvider({ children }: { children: ReactNode }) {
  const [answered, setAnswered] = useState(false);
  return (
    <Answered value={{ answered, markAnswered: () => setAnswered(true) }}>
      {children}
    </Answered>
  );
}

/** Called when a checked answer is right or wrong. */
export function useMarkAnswered() {
  return use(Answered)?.markAnswered;
}

/** Shows its content once the task has been answered. */
export function AfterAnswer({ children }: { children: ReactNode }) {
  const state = use(Answered);
  if (state && !state.answered) return null;
  return children;
}
