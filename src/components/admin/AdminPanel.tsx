"use client";

import { motion } from "framer-motion";
import {
  ExternalLink,
  LayoutGrid,
  Lock,
  LogOut,
  Megaphone,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { ProductManager } from "./ProductManager";
import { PromotionManager } from "./PromotionManager";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";
import { supabaseConfigured, getBrowserClient } from "@/lib/supabase";

type Tab = "cardapio" | "avisos";

export function AdminPanel() {
  const supabase = useMemo(() => getBrowserClient(), []);
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<Tab>("cardapio");

  useEffect(() => {
    if (!supabase) {
      setChecking(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecking(false);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => subscription.unsubscribe();
  }, [supabase]);

  if (checking) {
    return (
      <div className="grid min-h-[60dvh] place-items-center">
        <div className="size-10 animate-pulse rounded-full bg-surface-3" />
      </div>
    );
  }

  if (!supabaseConfigured() || !supabase) {
    return (
      <Shell>
        <Notice
          title="Supabase não configurado"
          body="Adicione NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY no arquivo .env.local para habilitar o painel. O site público continua funcionando com os dados de exemplo."
        />
      </Shell>
    );
  }

  if (!session) {
    return (
      <Shell>
        <LoginForm />
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-full border border-line bg-surface/60 p-1">
          {(
            [
              { id: "cardapio", label: "Cardápio", icon: LayoutGrid },
              { id: "avisos", label: "Avisos", icon: Megaphone },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-pressed={tab === item.id}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                tab === item.id ? "text-on-accent" : "text-ink-soft hover:text-ink"
              }`}
            >
              {tab === item.id ? (
                <motion.span
                  layoutId="admin-tab"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                />
              ) : null}
              <item.icon className="relative size-4" strokeWidth={1.5} />
              <span className="relative">{item.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => supabase.auth.signOut()}
          className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
        >
          <LogOut className="size-4" strokeWidth={1.5} />
          Sair
        </button>
      </div>

      {tab === "cardapio" ? <ProductManager /> : <PromotionManager />}
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh]">
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/brand/logo.png"
              alt=""
              width={88}
              height={88}
              className="size-10 shrink-0 rounded-full object-cover"
              priority
            />
            <span className="font-display text-[15px] text-ink">
              {SITE.name}
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-ink-soft transition-colors duration-300 hover:text-accent"
          >
            Ver site
            <ExternalLink className="size-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 md:py-14">{children}</main>
    </div>
  );
}

function Notice({ title, body }: { title: string; body: string }) {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-accent/12 text-accent">
        <Lock className="size-6" strokeWidth={1.5} />
      </span>
      <h1 className="mt-5 font-display text-3xl text-ink">{title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{body}</p>
    </div>
  );
}

function LoginForm() {
  const supabase = useMemo(() => getBrowserClient(), []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError(null);
    const { error: err } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setBusy(false);
    if (err) setError("E-mail ou senha inválidos.");
  };

  return (
    <div className="mx-auto max-w-md py-10">
      <div className="bezel rounded-[2rem] p-1.5">
        <div className="rounded-[calc(2rem-0.375rem)] border border-line bg-surface p-7 sm:p-9">
          <span className="grid size-12 place-items-center rounded-full bg-accent/12 text-accent">
            <Lock className="size-5" strokeWidth={1.5} />
          </span>
          <h1 className="mt-5 font-display text-3xl text-ink">Painel</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Entre com o e-mail e a senha cadastrados no Supabase Auth.
          </p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm text-ink">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={INPUT}
                placeholder="voce@email.com"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="password" className="text-sm text-ink">
                Senha
              </label>
              <input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className={INPUT}
                placeholder="••••••••"
              />
            </div>

            {error ? (
              <p
                role="alert"
                className="rounded-[var(--radius-input)] border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
              >
                {error}
              </p>
            ) : null}

            <Button type="submit" disabled={busy} className="mt-2 w-full">
              {busy ? "Entrando..." : "Entrar"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

const INPUT =
  "w-full rounded-[var(--radius-input)] border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors duration-300 placeholder:text-ink-faint focus:border-accent";
