import { redirect } from "next/navigation";

/** The results moved into the manager pages. Old bookmarks still work. */
export default function AdminPage() {
  redirect("/managers/results");
}
