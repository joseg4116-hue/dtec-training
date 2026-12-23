import { cookies } from "next/headers";
import { COOKIE, newSession, onb, passwordOk, SESSION_SECONDS, signedIn } from "@/lib/managers";

export async function GET() {
  return Response.json({ signedIn: await signedIn() });
}

export async function POST(req: Request) {
  const { password } = await req.json().catch(() => ({}));
  if (!passwordOk(password)) {
    await new Promise((r) => setTimeout(r, 1000)); // slows down guessing
    return Response.json({ error: "Wrong password." }, { status: 401 });
  }
  const db = await onb("claim");
  if (db.error) return Response.json({ error: "Can’t reach the checklist right now. Try again in a minute." }, { status: 503 });
  (await cookies()).set(COOKIE, newSession(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: SESSION_SECONDS });
  return Response.json({ ok: true });
}

export async function DELETE() {
  (await cookies()).delete(COOKIE);
  return Response.json({ ok: true });
}
