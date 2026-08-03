"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signup, type SignupState } from "./actions";

export default function SignupPage() {
  const [state, action, pending] = useActionState<
    SignupState | undefined,
    FormData
  >(signup, undefined);

  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <h1 className="mb-6 text-2xl font-semibold">新規登録</h1>

        <form action={action} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm">
            ニックネーム
            <input
              name="nickname"
              type="text"
              autoComplete="username"
              required
              className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm">
            メールアドレス
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm">
            パスワード（6文字以上）
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
            />
          </label>

          {state?.error && (
            <p className="text-sm text-red-600 dark:text-red-400">{state.error}</p>
          )}
          {state?.message && (
            <p className="text-sm text-green-700 dark:text-green-400">
              {state.message}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="rounded bg-zinc-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900"
          >
            {pending ? "登録中..." : "登録する"}
          </button>
        </form>

        <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
          既にアカウントをお持ちの方は{" "}
          <Link href="/login" className="underline">
            ログイン
          </Link>
        </p>
      </div>
    </main>
  );
}
