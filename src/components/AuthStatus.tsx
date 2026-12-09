"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

export function AuthStatus() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    sb.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
    const { data } = sb.auth.onAuthStateChange((_e, session) => setEmail(session?.user.email ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!supabaseConfigured) return <span className="guest" title="Progress is saved in this browser only">Guest mode</span>;
  if (!email) return <Link className="btn sm" href="/login">Sign in</Link>;
  return (
    <span className="who">
      <span className="email">{email}</span>
      <button type="button" className="btn sm" onClick={() => getSupabase()?.auth.signOut()}>Sign out</button>
    </span>
  );
}
