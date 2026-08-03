"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type SignupState = { error?: string; message?: string };

export async function signup(
  _prevState: SignupState | undefined,
  formData: FormData
): Promise<SignupState> {
  const nickname = String(formData.get("nickname") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!nickname || !email || !password) {
    return { error: "すべての項目を入力してください。" };
  }
  if (password.length < 6) {
    return { error: "パスワードは6文字以上にしてください。" };
  }

  const supabase = await createClient();

  const { data: existing } = await supabase
    .from("profiles")
    .select("id")
    .eq("nickname", nickname)
    .maybeSingle();

  if (existing) {
    return { error: "このニックネームは既に使われています。" };
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { nickname } },
  });

  if (error) {
    return { error: error.message };
  }

  if (!data.session) {
    return {
      message:
        "確認メールを送信しました。メール内のリンクを開いてから、ログインしてください。",
    };
  }

  revalidatePath("/", "layout");
  redirect("/");
}
