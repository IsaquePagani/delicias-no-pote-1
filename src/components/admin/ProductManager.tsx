"use client";

import { ImagePlus, Pencil, RotateCcw, Trash2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { CATEGORIES, CATEGORY_MAP } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { getBrowserClient } from "@/lib/supabase";
import { removeProductImage, uploadProductImage } from "@/lib/storage";
import type { CategoryId, Product } from "@/lib/types";

const EMPTY = {
  title: "",
  description: "",
  price: "",
  category: "bolos" as CategoryId,
  image_url: "",
  is_available: true,
  is_featured: false,
};

type Draft = typeof EMPTY;

export function ProductManager() {
  const [rows, setRows] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [formError, setFormError] = useState<string | null>(null);
  const [filter, setFilter] = useState<CategoryId | "todos">("todos");
  const [uploading, setUploading] = useState(false);

  const supabase = useMemo(() => getBrowserClient(), []);

  const load = async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error: err } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false });
    setError(
      err
        ? `${err.message} — confira NEXT_PUBLIC_SUPABASE_URL e a chave no .env.local`
        : null,
    );
    setRows((data as Product[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supabase]);

  const visible = useMemo(
    () =>
      filter === "todos"
        ? rows
        : rows.filter((row) => row.category === filter),
    [rows, filter],
  );

  const startCreate = () => {
    setEditing(null);
    setDraft(EMPTY);
    setFormError(null);
  };

  const onPickImage = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !supabase) return;

    setUploading(true);
    setFormError(null);
    const previous = draft.image_url;
    try {
      const url = await uploadProductImage(supabase, file);
      if (previous) await removeProductImage(supabase, previous);
      setDraft((current) => ({ ...current, image_url: url }));
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Falha ao enviar a foto.");
    } finally {
      setUploading(false);
    }
  };

  const clearImage = async () => {
    const previous = draft.image_url;
    setDraft((current) => ({ ...current, image_url: "" }));
    if (supabase && previous) await removeProductImage(supabase, previous);
  };

  const startEdit = (product: Product) => {
    setEditing(product);
    setDraft({
      title: product.title,
      description: product.description ?? "",
      price: String(product.price),
      category: product.category,
      image_url: product.image_url ?? "",
      is_available: product.is_available,
      is_featured: product.is_featured,
    });
    setFormError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!supabase) return;

    const price = Number(draft.price.replace(",", "."));
    if (!draft.title.trim()) return setFormError("Informe o nome do item.");
    if (!Number.isFinite(price) || price < 0)
      return setFormError("Informe um preço válido.");

    setSaving(true);
    setFormError(null);

    const payload = {
      title: draft.title.trim(),
      description: draft.description.trim() || null,
      price,
      category: draft.category,
      image_url: draft.image_url.trim() || null,
      is_available: draft.is_available,
      is_featured: draft.is_featured,
    };

    const { error: err } = editing
      ? await supabase.from("products").update(payload).eq("id", editing.id)
      : await supabase.from("products").insert(payload);

    setSaving(false);
    if (err) {
      setFormError(err.message);
      return;
    }
    startCreate();
    void load();
  };

  const toggle = async (product: Product, field: "is_available" | "is_featured") => {
    if (!supabase) return;
    await supabase
      .from("products")
      .update({ [field]: !product[field] })
      .eq("id", product.id);
    void load();
  };

  const destroy = async (product: Product) => {
    if (!supabase) return;
    if (!window.confirm(`Excluir “${product.title}”? Essa ação não volta atrás.`))
      return;
    await supabase.from("products").delete().eq("id", product.id);
    if (editing?.id === product.id) startCreate();
    void load();
  };

  if (loading) return <LoadingState />;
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
              {editing ? "Editar item" : "Novo item"}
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

          <div className="mt-5 space-y-4">
            <Field label="Nome" htmlFor="p-title">
              <input
                id="p-title"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className={INPUT}
                placeholder="Ex.: Bolo de Brigadeiro"
              />
            </Field>

            <Field label="Descrição" htmlFor="p-desc">
              <textarea
                id="p-desc"
                rows={3}
                value={draft.description}
                onChange={(e) =>
                  setDraft({ ...draft, description: e.target.value })
                }
                className={`${INPUT} resize-y`}
                placeholder="Ingredientes ou detalhe do preparo"
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Preço (R$)" htmlFor="p-price">
                <input
                  id="p-price"
                  inputMode="decimal"
                  value={draft.price}
                  onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                  className={INPUT}
                  placeholder="0,00"
                />
              </Field>

              <Field label="Categoria" htmlFor="p-category">
                <select
                  id="p-category"
                  value={draft.category}
                  onChange={(e) =>
                    setDraft({ ...draft, category: e.target.value as CategoryId })
                  }
                  className={INPUT}
                >
                  {CATEGORIES.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.short}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field
              label="Foto"
              htmlFor="p-image"
              hint="JPG, PNG, WebP ou AVIF, até 5 MB."
            >
              <div className="flex items-center gap-3">
                <label
                  htmlFor="p-image"
                  className="grid size-20 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-[var(--radius-input)] border border-line bg-canvas transition-colors duration-300 hover:border-accent"
                >
                  {draft.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={draft.image_url}
                      alt=""
                      className="size-full object-cover"
                    />
                  ) : (
                    <ImagePlus className="size-5 text-ink-faint" strokeWidth={1.5} />
                  )}
                </label>

                <div className="min-w-0 flex-1">
                  <input
                    id="p-image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={onPickImage}
                    className="block w-full text-xs text-ink-soft file:mr-3 file:rounded-full file:border-0 file:bg-accent file:px-3.5 file:py-2 file:text-xs file:font-medium file:text-on-accent hover:file:opacity-90"
                  />
                  {uploading ? (
                    <p className="mt-1.5 text-xs text-ink-faint">Enviando foto...</p>
                  ) : null}
                  {draft.image_url ? (
                    <button
                      type="button"
                      onClick={clearImage}
                      className="mt-1.5 text-xs text-ink-faint underline-offset-2 transition-colors duration-300 hover:text-red-600 hover:underline"
                    >
                      Remover foto
                    </button>
                  ) : null}
                </div>
              </div>
            </Field>

            <div className="flex flex-wrap gap-4 pt-1">
              <Toggle
                label="Disponível"
                checked={draft.is_available}
                onChange={(v) => setDraft({ ...draft, is_available: v })}
              />
              <Toggle
                label="Destaque"
                checked={draft.is_featured}
                onChange={(v) => setDraft({ ...draft, is_featured: v })}
              />
            </div>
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
                : "Adicionar ao cardápio"}
          </Button>
        </div>
      </form>

      <div>
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {(["todos", ...CATEGORIES.map((c) => c.id)] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              aria-pressed={filter === id}
              className={`shrink-0 rounded-full border px-3.5 py-2 text-xs transition-colors duration-300 ${
                filter === id
                  ? "border-transparent bg-accent text-on-accent"
                  : "border-line text-ink-soft hover:border-line-strong hover:text-ink"
              }`}
            >
              {id === "todos" ? "Todos" : CATEGORY_MAP[id].short}
            </button>
          ))}
        </div>

        <ul className="mt-4 space-y-2.5">
          {visible.map((product) => (
            <li
              key={product.id}
              className="flex flex-wrap items-center gap-3 rounded-[var(--radius-input)] border border-line bg-surface px-4 py-3"
            >
              <div className="min-w-0 flex-1">
                <p
                  className={`truncate font-medium ${
                    product.is_available ? "text-ink" : "text-ink-faint line-through"
                  }`}
                >
                  {product.title}
                </p>
                <p className="text-xs text-ink-faint">
                  {CATEGORY_MAP[product.category]?.short} ·{" "}
                  {formatPrice(product.price)}
                </p>
              </div>

              <IconAction
                label={product.is_available ? "Esconder" : "Mostrar"}
                active={product.is_available}
                onClick={() => toggle(product, "is_available")}
              >
                {product.is_available ? "Visível" : "Oculto"}
              </IconAction>

              <IconAction
                label="Destaque"
                active={product.is_featured}
                onClick={() => toggle(product, "is_featured")}
              >
                {product.is_featured ? "Destaque" : "Comum"}
              </IconAction>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => startEdit(product)}
                  aria-label={`Editar ${product.title}`}
                  className="grid size-9 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-surface-2 hover:text-accent"
                >
                  <Pencil className="size-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => destroy(product)}
                  aria-label={`Excluir ${product.title}`}
                  className="grid size-9 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-surface-2 hover:text-red-600"
                >
                  <Trash2 className="size-4" strokeWidth={1.5} />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {visible.length === 0 ? (
          <p className="mt-6 rounded-[var(--radius-input)] border border-line bg-surface/60 px-5 py-8 text-center text-sm text-ink-soft">
            Nenhum item nesta categoria. Use o formulário ao lado para criar.
          </p>
        ) : null}
      </div>
    </div>
  );
}

const INPUT =
  "w-full rounded-[var(--radius-input)] border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors duration-300 placeholder:text-ink-faint focus:border-accent";

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={htmlFor} className="text-sm text-ink">
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs text-ink-faint">{hint}</p> : null}
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-ink">
      <span
        className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${
          checked ? "bg-accent" : "bg-surface-3"
        }`}
      >
        <span
          className={`absolute top-0.5 size-5 rounded-full bg-surface shadow transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            checked ? "translate-x-[1.375rem]" : "translate-x-0.5"
          }`}
        />
      </span>
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      {label}
    </label>
  );
}

function IconAction({
  children,
  active,
  onClick,
  label,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs transition-colors duration-300 ${
        active
          ? "border-accent/40 text-accent"
          : "border-line text-ink-faint hover:text-ink"
      }`}
    >
      {active && label !== "Destaque" ? (
        <RotateCcw className="size-3" strokeWidth={2} />
      ) : null}
      {children}
    </button>
  );
}

function LoadingState() {
  return (
      <div className="space-y-2.5" aria-busy="true" aria-label="Carregando itens">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-16 animate-pulse rounded-[var(--radius-input)] border border-line bg-surface/60"
          />
        ))}
      </div>
  );
}

