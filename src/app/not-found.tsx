import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import general from "@/content/cms/general.json";

const page = general.notFound;

export default function NotFound() {
  return (
    <Container className="flex flex-1 flex-col items-center justify-center py-20 text-center">
      <Image
        src="/illustrations/computational-thinking.png"
        alt=""
        width={182}
        height={126}
        className="h-auto w-44"
      />
      <h1 className="mt-6 text-3xl font-semibold">{page.title}</h1>
      <p className="mt-3 max-w-[44ch] text-ink-soft">{page.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonVariants()}>
          {page.home}
        </Link>
        <Link
          href="/tasks"
          className={buttonVariants({ variant: "secondary" })}
        >
          {page.tasks}
        </Link>
      </div>
    </Container>
  );
}
