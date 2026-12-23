/** Keep only known fields, as trimmed text of a sane length. */
export function cleanInfo(raw: unknown, keys: string[]) {
  const out: Record<string, string> = {};
  if (raw && typeof raw === "object")
    for (const [k, v] of Object.entries(raw)) if (keys.includes(k) && typeof v === "string") out[k] = v.trim().slice(0, 2000);
  return out;
}
export function reply(r: { error?: string }) {
  const status = !r.error ? 200 : r.error === "not found" ? 404 : 503;
  return Response.json(r, { status, headers: { "Cache-Control": "no-store" } });
}
