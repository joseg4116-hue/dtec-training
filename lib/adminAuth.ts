import { NextRequest } from "next/server";
import { signedIn } from "@/lib/managers";

// A signed-in manager can see the results. Otherwise the admin password comes from the x-admin-key header (preferred) or the
// legacy ?key= query param used by the original dashboard.
export async function isAdmin(req: NextRequest): Promise<boolean> {
  if (await signedIn()) return true;
  const key = req.headers.get("x-admin-key") ?? req.nextUrl.searchParams.get("key");
  return !!key && key === process.env.ADMIN_PASSWORD;
}
