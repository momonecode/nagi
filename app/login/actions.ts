"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type LoginState = { error?: string };

export async function login(
  _prevState: LoginState | undefined,
  formData: FormData
): Promise<LoginState> {
  const nickname = String(formData.get("nickname") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!nickname || !password) {
    return { error: "ニックネームとパスワードを入力してください。" };
  }

  const supabase = await createClient();

  const { data: email, error: lookupError } = await supabase.rpc(
    "email_for_nickname",
    { p_nickname: nickname }
  );

  if (lookupError || !email) {
    return { error: "ニックネームまたはパスワードが正しくありません。" };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "ニックネームまたはパスワードが正しくありません。" };
  }

  revalidatePath("/", "layout");
  redirect("/");
}
