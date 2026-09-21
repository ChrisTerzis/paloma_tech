import { supabase } from "./supabaseClient.js";

/** True if this auth user has a row in public.admins (RLS: users may only read their own row). */
export async function userIsInAdminsTable(userId) {
  if (!supabase || !userId) return false;
  const { data, error } = await supabase.from("admins").select("id").eq("user_id", userId).maybeSingle();
  return Boolean(data) && !error;
}
