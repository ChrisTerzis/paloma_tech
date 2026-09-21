import { supabase } from "./supabaseClient.js";

/**
 * @param {string} email
 * @param {string} [source] e.g. "landing" | "learn_more"
 * @returns {{ ok: true } | { ok: false; error: string; isDuplicate?: boolean }}
 */
export async function submitEarlyAccessSignup(email, source = null) {
  if (!supabase) {
    return {
      ok: false,
      error: "Sign-up is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.",
    };
  }

  const normalized = String(email ?? "").trim().toLowerCase();
  if (!normalized) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const { error } = await supabase.from("early_access_signups").insert({
    email: normalized,
    source: source || null,
  });

  if (error) {
    if (error.code === "23505") {
      return {
        ok: false,
        error: "That email is already on the list. Thanks for your interest!",
        isDuplicate: true,
      };
    }
    return { ok: false, error: error.message || "Something went wrong. Please try again." };
  }

  return { ok: true };
}
