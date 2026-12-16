import { useSelectedLayoutSegments } from "next/navigation";

/**
 * True on a single example task (/tasks/<slug>). One task fills a laptop or
 * phone screen, so the deadline strip and the phone button stay away there.
 */
export function useOnTaskPage() {
  const [section, page] = useSelectedLayoutSegments();
  return section === "tasks" && page !== undefined && page !== "about";
}
