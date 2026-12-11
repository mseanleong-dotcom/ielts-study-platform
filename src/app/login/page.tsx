"use client";

import { useState } from "react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb) return;
    setState("sending");
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/` } });
    if (error) {
      setError(error.message);
      setState("error");
    } else setState("sent");
  }

  if (!supabaseConfigured) {
    return (
      <div className="narrow">
        <h1>Sign in</h1>
        <p>Accounts are not set up on this copy of the app yet. You can still use every lesson and test: progress is saved in this browser.</p>
      </div>
    );
  }

  return (
    <form className="narrow" onSubmit={onSubmit}>
      <h1>Sign in</h1>
      <p>We will email you a sign-in link. No password needed. Open the link on this device.</p>
      <p>Your progress is then saved to your account, so you can carry on from any device. Anything you have already done here as a guest is kept.</p>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button className="btn primary" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending" : "Email me a link"}
      </button>
      {state === "sent" && <p className="okmsg">Check your inbox for the sign-in link.</p>}
      {state === "error" && <p className="errmsg">{error}</p>}
    </form>
  );
}
