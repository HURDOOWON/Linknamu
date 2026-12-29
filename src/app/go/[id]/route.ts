import { after, type NextRequest } from "next/server";
import { profile } from "@/data/profile";
import { recordClick } from "@/lib/clicks";

export async function GET(request: NextRequest, ctx: RouteContext<"/go/[id]">) {
  const { id } = await ctx.params;
  const link = profile.links.find((item) => item.id === id);
  if (!link) return new Response("Not Found", { status: 404 });

  // HEAD 요청(링크 검사기 등)은 클릭으로 세지 않는다.
  if (request.method === "GET") {
    after(() => recordClick(link.id));
  }

  return new Response(null, {
    status: 302,
    headers: { Location: link.url, "Cache-Control": "no-store" },
  });
}
