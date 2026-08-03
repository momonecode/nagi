import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("nickname")
    .eq("id", user.id)
    .maybeSingle();

  async function logout() {
    "use server";
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/login");
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-2xl font-semibold">
        ようこそ、{profile?.nickname ?? user.email} さん
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{user.email}</p>

      <form action={logout}>
        <button
          type="submit"
          className="rounded border border-zinc-300 px-3 py-2 text-sm font-medium dark:border-zinc-700"
        >
          ログアウト
        </button>
      </form>
    </main>
  );
}
