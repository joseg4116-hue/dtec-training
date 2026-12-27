"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Arrow, BackLink, TopBar } from "@/components/CrewUI";
import { rememberSignIn } from "@/components/managers/session";

const NAME_KEY = "dtec_manager_name";
type Ctx = { me: string; signOut: () => void; call: <T>(url: string, init?: RequestInit) => Promise<T> };
const ManagerCtx = createContext<Ctx | null>(null);
export const useManager = () => useContext(ManagerCtx)!;

const field = "on-light w-full rounded-none bg-paper px-5 py-4 text-lg text-ink outline-none focus:ring-3 focus:ring-accent";

/** Shows the sign-in until the manager is in, then the page. */
export default function Gate({ back, fill = false, children }: { back?: { href: string; label: string }; fill?: boolean; children: React.ReactNode }) {
  const [state, setState] = useState<"loading" | "out" | "in">("loading");
  const [me, setMe] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const name = localStorage.getItem(NAME_KEY) ?? "";
    fetch("/api/managers/login").then((r) => r.json()).then((j) => { setMe(name); setState(j.signedIn && name ? "in" : "out"); }).catch(() => setState("out"));
  }, []);

  const call = useCallback(async <T,>(url: string, init?: RequestInit): Promise<T> => {
    const res = await fetch(url, init);
    if (res.status === 401) setState("out");
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error ?? "failed");
    return json;
  }, []);

  const signOut = useCallback(() => { rememberSignIn(""); fetch("/api/managers/login", { method: "DELETE" }).finally(() => { setPassword(""); setState("out"); }); }, []);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/managers/login", { method: "POST", body: JSON.stringify({ password }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) { setError(json.error ?? "Something went wrong. Try again."); return; }
      const name = me.trim();
      localStorage.setItem(NAME_KEY, name);
      rememberSignIn(password); setMe(name); setPassword(""); setState("in");
    } catch { setError("No connection. Try again."); } finally { setBusy(false); }
  };

  return (
    <div className={`crew-ui ${fill ? "flex h-dvh flex-col" : ""}`}>
      <div className="print:hidden">
        <TopBar left={<BackLink href={back?.href ?? "/"}>{back?.label ?? "Home"}</BackLink>}
          right={state === "in" ? <button type="button" onClick={signOut} className="-mr-2 px-2 py-3">Sign out</button> : null} />
      </div>
      {state === "loading" ? <div className="hero min-h-[296px] bg-band" aria-busy="true" /> : state === "in" ? (
        <ManagerCtx.Provider value={{ me, signOut, call }}>{children}</ManagerCtx.Provider>
      ) : (
        <div className="hero bg-band">
          <form onSubmit={signIn} className="mx-auto max-w-xl px-6 pt-7 pb-8">
            <h1 className="text-[34px] leading-[1.08] font-semibold tracking-[-0.02em]">Managers</h1>
            <p className="mt-2 mb-6">One password opens results, new hires and Safety Hub.</p>
            <label htmlFor="m-name" className="mb-1 block font-medium">Your name</label>
            <input id="m-name" required autoComplete="name" value={me} onChange={(e) => setMe(e.target.value)} className={field} />
            <label htmlFor="m-pass" className="mt-4 mb-1 block font-medium">Password</label>
            <input id="m-pass" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={field} />
            {error && <p role="alert" className="mt-3 font-medium">{error}</p>}
            <button type="submit" disabled={busy} className="mt-4 flex w-full items-center justify-between bg-btn px-5 py-[17px] text-lg font-medium text-btn-ink active:bg-btn-press disabled:opacity-60">
              {busy ? "Signing in" : "Sign in"} <Arrow />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
