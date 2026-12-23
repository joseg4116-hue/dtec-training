import { DOCS } from "@/data/onboarding";
import { readDoc, signedIn } from "@/lib/managers";

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!(await signedIn())) return Response.json({ error: "Sign in" }, { status: 401 });
  const doc = DOCS.find((d) => d.id === name);
  const pdf = doc && (await readDoc(doc.id));
  if (!pdf) return Response.json({ error: "not found" }, { status: 404 });
  return new Response(new Uint8Array(pdf), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${doc.id}.pdf"`, "Cache-Control": "private, no-store" },
  });
}
