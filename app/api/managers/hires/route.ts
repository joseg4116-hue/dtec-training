import { INFO_KEYS } from "@/data/onboarding";
import { onb, signedIn } from "@/lib/managers";
import { cleanInfo, reply } from "@/lib/managersInput";

export async function GET() {
  if (!(await signedIn())) return Response.json({ error: "Sign in" }, { status: 401 });
  return reply(await onb("list"));
}

export async function POST(req: Request) {
  if (!(await signedIn())) return Response.json({ error: "Sign in" }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  const info = cleanInfo(body.info, INFO_KEYS);
  if (!info.name) return Response.json({ error: "Name is missing" }, { status: 400 });
  return reply(await onb("create", null, { info, by: String(body.by ?? "").slice(0, 60) }));
}
