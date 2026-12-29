import type { LinkItem } from "@/data/profile";

export function LinkCard({ id, title }: Pick<LinkItem, "id" | "title">) {
  return (
    // /go/[id]는 클릭을 기록하는 Route Handler라 프리페치되는 <Link> 대신 <a>를 쓴다.
    <a
      href={`/go/${id}`}
      target="_blank"
      rel="noopener"
      className="block rounded-xl border border-foreground/15 bg-card px-5 py-4 text-center font-medium shadow-sm transition hover:border-emerald-600 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
    >
      {title}
    </a>
  );
}
