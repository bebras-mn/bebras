import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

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
      <h1 className="mt-6 text-3xl font-semibold">Хуудас олдсонгүй</h1>
      <p className="mt-3 max-w-[44ch] text-ink-soft">
        Энэ хаягаар хуудас алга. Минж ч гэсэн олж чадсангүй. Нүүр хуудаснаас
        эхэлж үзээрэй.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonVariants()}>
          Нүүр хуудас руу
        </Link>
        <Link
          href="/tasks"
          className={buttonVariants({ variant: "secondary" })}
        >
          Жишээ бодлого
        </Link>
      </div>
    </Container>
  );
}
