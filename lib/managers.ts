import "server-only";
import { createDecipheriv, createHmac, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";
import { getSupabaseAdmin } from "@/lib/supabase";

// Managers sign in with the same password as the /admin dashboard. The cookie holds a signed
// expiry date, never the password.
export const COOKIE = "dtec_managers";
export const SESSION_SECONDS = 7 * 24 * 60 * 60;

const sign = (text: string) => createHmac("sha256", process.env.ADMIN_PASSWORD!).update(text).digest("hex");
const same = (a: string, b: string) => {
  const [x, y] = [a, b].map((s) => createHmac("sha256", "compare").update(s).digest());
  return timingSafeEqual(x, y);
};

export const passwordOk = (p: unknown) => !!process.env.ADMIN_PASSWORD && typeof p === "string" && same(p, process.env.ADMIN_PASSWORD);
export function newSession() {
  const exp = String(Date.now() + SESSION_SECONDS * 1000);
  return `${exp}.${sign("session:" + exp)}`;
}
export async function signedIn() {
  if (!process.env.ADMIN_PASSWORD) return false;
  const [exp, sig] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return !!exp && !!sig && Number(exp) > Date.now() && same(sig, sign("session:" + exp));
}

export async function onb<T = Record<string, unknown>>(action: string, id?: string | null, data?: unknown): Promise<T & { error?: string }> {
  const { data: out, error } = await getSupabaseAdmin().rpc("onb_call", {
    p_key: sign("onboarding-db"), p_action: action, p_id: id ?? null, p_data: data ?? {},
  });
  if (error) { console.error("onb_call", action, error.message); return { error: "database" } as T & { error: string }; }
  return out;
}

/** All quiz results or activity, newest first, for the results dashboard. */
export async function adminRows(what: "results" | "events") {
  await onb("claim"); // links the database to the password the first time
  const { data, error } = await getSupabaseAdmin().rpc("admin_rows", { p_key: sign("onboarding-db"), p_what: what });
  const problem = error?.message ?? data?.error;
  if (problem) { console.error("admin_rows", what, problem); return { rows: [], error: problem as string }; }
  return { rows: data.rows as unknown[], error: null };
}

let docsKey: Buffer | null = null;
/** The forms are encrypted in this repo because the repo is public. The key is in the database. */
export async function readDoc(id: string) {
  if (!docsKey) {
    const { key } = await onb<{ key?: string }>("docs_key");
    if (!key) return null;
    docsKey = Buffer.from(key, "hex");
  }
  const raw = await readFile(path.join(process.cwd(), "data", "onboarding-docs", `${id}.bin`));
  const d = createDecipheriv("aes-256-gcm", docsKey, raw.subarray(0, 12));
  d.setAuthTag(raw.subarray(12, 28));
  return Buffer.concat([d.update(raw.subarray(28)), d.final()]);
}
