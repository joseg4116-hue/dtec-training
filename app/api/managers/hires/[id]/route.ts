import { INFO_KEYS, ITEMS } from "@/data/onboarding";
import { onb, signedIn } from "@/lib/managers";
import { cleanInfo, reply } from "@/lib/managersInput";

type Ctx = { params: Promise<{ id: string }> };
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

async function check({ params }: Ctx) {
  const { id } = await params;
  if (!(await signedIn())) return { bad: Response.json({ error: "Sign in" }, { status: 401 }) };
  if (!UUID.test(id)) return { bad: Response.json({ error: "not found" }, { status: 404 }) };
  return { id };
}

export async function GET(_req: Request, ctx: Ctx) {
  const { id, bad } = await check(ctx);
  return bad ?? reply(await onb("get", id));
}

export async function PATCH(req: Request, ctx: Ctx) {
  const { id, bad } = await check(ctx);
  if (bad) return bad;
  const body = await req.json().catch(() => ({}));
  const by = String(body.by ?? "").slice(0, 60);
  if (body.info) return reply(await onb("info", id, { info: cleanInfo(body.info, INFO_KEYS) }));
  if (typeof body.finished === "boolean") return reply(await onb("finish", id, { finished: body.finished }));
  if (typeof body.key === "string" && Object.hasOwn(ITEMS, body.key)) {
    const patch: Record<string, boolean> = {};
    for (const k of ["needed", "done"]) if (typeof body[k] === "boolean") patch[k] = body[k];
    if (Object.keys(patch).length) return reply(await onb("item", id, { key: body.key, patch, by }));
  }
  return Response.json({ error: "Nothing to change" }, { status: 400 });
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const { id, bad } = await check(ctx);
  return bad ?? reply(await onb("delete", id));
}
