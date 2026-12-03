"use client";

import { Check, Megaphone, Pencil, Plus, Trash2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { WEEKDAY_LABELS } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { getBrowserClient } from "@/lib/supabase";
import type { Promotion } from "@/lib/types";

const EMPTY = {
  title: "",
  description: "",
  day_of_week: "1",
  price: "",
  active: true,
};

type Draft = typeof EMPTY;

export function PromotionManager() {
  const [rows, setRows] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<Promotion | null>(null);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [formError, setFormError] = useState<string | null>(null);

  const supabase = useMemo(() => getBrowserClient(), []);

  const load = async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error: err } = await supabase
      .from("promotions")
      .select("*")
      .order("day_of_week", { ascending: true });
    setError(err?.message ?? null);
    setRows((data as Promotion[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supabase]);

  const startCreate = () => {
    setEditing(null);
    setDraft(EMPTY);
    setFormError(null);
  };

  const startEdit = (promotion: Promotion) => {
    setEditing(promotion);
    setDraft({
      title: promotion.title,
      description: promotion.description ?? "",
      day_of_week: String(promotion.day_of_week),
      price: promotion.price == null ? "" : String(promotion.price),
      active: promotion.active,
    });
    setFormError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase) return;

    if (!draft.title.trim()) return setFormError("Informe o título do aviso.");

    const rawPrice = draft.price.trim();
    const price = rawPrice ? Number(rawPrice.replace(",", ".")) : null;
    if (rawPrice && (!Number.isFinite(price!) || price! < 0))
      return setFormError("Informe um preço válido.");

    setSaving(true);
    setFormError(null);

    const payload = {
      title: draft.title.trim(),
      description: draft.description.trim() || null,
      day_of_week: Number(draft.day_of_week),
      price,
      active: draft.active,
    };

    const { error: err } = editing
      ? await supabase.from("promotions").update(payload).eq("id", editing.id)
      : await supabase.from("promotions").insert(payload);

    setSaving(false);
    if (err) {
      setFormError(err.message);
      return;
    }
    startCreate();
    void load();
  };

  const toggle = async (promotion: Promotion) => {
    if (!supabase) return;
    await supabase
      .from("promotions")
      .update({ active: !promotion.active })
      .eq("id", promotion.id);
    void load();
  };

  const destroy = async (promotion: Promotion) => {
    if (!supabase) return;
    if (!window.confirm(`Excluir o aviso “${promotion.title}”?`)) return;
    await supabase.from("promotions").delete().eq("id", promotion.id);
    if (editing?.id === promotion.id) startCreate();
    void load();
  };

  if (loading)
    return (
      <div className="space-y-2.5" aria-busy="true">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-20 animate-pulse rounded-[var(--radius-input)] border border-line bg-surface/60"
          />
        ))}
      </div>
    );

  if (error)
    return (
      <p className="rounded-[var(--radius-input)] border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
        {error}
      </p>
    );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-8">
      <form
        onSubmit={save}
        className="bezel h-fit rounded-[var(--radius-card)] p-1.5 lg:sticky lg:top-28"
      >
        <div className="rounded-[calc(var(--radius-card)-0.375rem)] border border-line bg-surface p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl text-ink">
              {editing ? "Editar aviso" : "Novo aviso"}
            </h2>
            {editing ? (
              <button
                type="button"
                onClick={startCreate}
                aria-label="Cancelar edição"
                className="grid size-8 place-items-center rounded-full text-ink-faint transition-colors duration-300 hover:bg-surface-2 hover:text-ink"
              >
                <X className="size-4" strokeWidth={1.5} />
              </button>
            ) : null}
          </div>

          <p className="mt-1 text-xs text-ink-faint">
            O aviso ativo do dia aparece no banner da home.
          </p>

          <div className="mt-5 space-y-4">
            <div className="grid gap-2">
              <label htmlFor="pr-title" className="text-sm text-ink">
                Título
              </label>
              <input
                id="pr-title"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className={INPUT}
                placeholder="Ex.: Promoção de mousses"
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="pr-desc" className="text-sm text-ink">
                Texto do banner
              </label>
              <textarea
                id="pr-desc"
                rows={3}
                value={draft.description}
                onChange={(e) =>
                  setDraft({ ...draft, description: e.target.value })
                }
                className={`${INPUT} resize-y`}
                placeholder="Ex.: Sexta-feira: 3 mousses por R$ 27,00."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <label htmlFor="pr-day" className="text-sm text-ink">
                  Dia da semana
                </label>
                <select
                  id="pr-day"
                  value={draft.day_of_week}
                  onChange={(e) =>
                    setDraft({ ...draft, day_of_week: e.target.value })
                  }
                  className={INPUT}
                >
                  {WEEKDAY_LABELS.map((label, index) => (
                    <option key={label} value={index}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-2">
                <label htmlFor="pr-price" className="text-sm text-ink">
                  Preço (R$)
                </label>
                <input
                  id="pr-price"
                  inputMode="decimal"
                  value={draft.price}
                  onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                  className={INPUT}
                  placeholder="Opcional"
                />
              </div>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-ink">
              <span
                className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${
                  draft.active ? "bg-accent" : "bg-surface-3"
                }`}
              >
                <span
                  className={`absolute top-0.5 size-5 rounded-full bg-surface shadow transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    draft.active
                      ? "translate-x-[1.375rem]"
                      : "translate-x-0.5"
                  }`}
                />
              </span>
              <input
                type="checkbox"
                className="sr-only"
                checked={draft.active}
                onChange={(event) =>
                  setDraft({ ...draft, active: event.target.checked })
                }
              />
              Ativo
            </label>
          </div>

          {formError ? (
            <p className="mt-4 text-sm text-red-600 dark:text-red-400">
              {formError}
            </p>
          ) : null}

          <Button type="submit" disabled={saving} className="mt-6 w-full">
            {saving
              ? "Salvando..."
              : editing
                ? "Salvar alterações"
                : "Adicionar aviso"}
          </Button>
        </div>
      </form>

      <div>
        {rows.length === 0 ? (
          <div className="rounded-[var(--radius-card)] border border-line bg-surface/60 px-5 py-14 text-center">
            <Megaphone className="mx-auto size-6 text-accent" strokeWidth={1.5} />
            <p className="mt-3 font-display text-xl text-ink">
              Nenhum aviso cadastrado
            </p>
            <p className="mx-auto mt-2 max-w-[38ch] text-sm text-ink-soft">
              Crie o primeiro aviso para o dia da semana e ele aparece no topo da
              página inicial.
            </p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {rows.map((promotion) => (
              <li
                key={promotion.id}
                className={`rounded-[var(--radius-input)] border px-4 py-4 transition-colors duration-300 ${
                  promotion.active
                    ? "border-line bg-surface"
                    : "border-line bg-surface/50"
                }`}
              >
                <div className="flex flex-wrap items-start gap-3">
                  <span className="mt-0.5 inline-flex shrink-0 items-center gap-2 rounded-full bg-accent/12 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-accent">
                    {WEEKDAY_LABELS[promotion.day_of_week]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`font-medium ${promotion.active ? "text-ink" : "text-ink-faint"}`}
                    >
                      {promotion.title}
                    </p>
                    {promotion.description ? (
                      <p className="mt-0.5 text-sm text-ink-soft">
                        {promotion.description}
                      </p>
                    ) : null}
                    {promotion.price != null ? (
                      <p className="mt-1 text-sm text-accent tabular-nums">
                        {formatPrice(promotion.price)}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggle(promotion)}
                      aria-label={promotion.active ? "Desativar aviso" : "Ativar aviso"}
                      className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs transition-colors duration-300 ${
                        promotion.active
                          ? "border-accent/40 text-accent"
                          : "border-line text-ink-faint hover:text-ink"
                      }`}
                    >
                      <Check className="size-3" strokeWidth={2} />
                      {promotion.active ? "Ativo" : "Inativo"}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEdit(promotion)}
                      aria-label={`Editar ${promotion.title}`}
                      className="grid size-9 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-surface-2 hover:text-accent"
                    >
                      <Pencil className="size-4" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() => destroy(promotion)}
                      aria-label={`Excluir ${promotion.title}`}
                      className="grid size-9 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-surface-2 hover:text-red-600"
                    >
                      <Trash2 className="size-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-ink-faint">
          <Plus className="mt-0.5 size-3.5 shrink-0" strokeWidth={2} />
          Se houver mais de um aviso ativo no mesmo dia, o mais recente aparece
          primeiro.
        </p>
      </div>
    </div>
  );
}

const INPUT =
  "w-full rounded-[var(--radius-input)] border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors duration-300 placeholder:text-ink-faint focus:border-accent";
