"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { CATEGORIES } from "@/lib/constants";
import type { CategoryId, Product } from "@/lib/types";

type Filter = CategoryId | "todos";

export function MenuSection({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Filter>("todos");

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["todos", products.length]]);
    for (const product of products) {
      map.set(product.category, (map.get(product.category) ?? 0) + 1);
    }
    return map;
  }, [products]);

  const visible = useMemo(() => {
    return products.filter(
      (product) => filter === "todos" || product.category === filter,
    );
  }, [products, filter]);

  const pills: { id: Filter; label: string }[] = [
    { id: "todos", label: "Tudo" },
    ...CATEGORIES.map((c) => ({ id: c.id as Filter, label: c.short })),
  ];

  return (
    <section id="cardapio" className="relative scroll-mt-24 py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-[2rem] leading-[1.08] tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl md:leading-[1.05]">
              Escolha o seu pote
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft sm:mt-4 sm:text-base">
              Monte seu pedido aqui e finalize pelo WhatsApp. Os itens que
              acabam somem do cardápio automaticamente.
            </p>
          </div>

        </div>

        <div className="mt-7 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-9">
          {pills.map((pill) => {
            const active = filter === pill.id;
            const count = counts.get(pill.id) ?? 0;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilter(pill.id)}
                aria-pressed={active}
                className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[13px] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] sm:h-11 sm:gap-2 sm:px-4 sm:text-sm ${
                  active
                    ? "border-transparent bg-accent text-on-accent"
                    : "border-line bg-surface/60 text-ink-soft hover:border-line-strong hover:text-ink"
                }`}
              >
                {pill.label}
                <span
                  className={`text-[11px] tabular-nums ${active ? "opacity-70" : "text-ink-faint"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-5 grid grid-cols-1 gap-2.5 sm:mt-8 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 ? (
          <div className="bezel mt-8 rounded-[var(--radius-card)] p-3">
            <div className="rounded-[calc(var(--radius-card)-0.375rem)] border border-line bg-surface px-6 py-16 text-center">
              <p className="font-display text-2xl text-ink">Nada por aqui</p>
              <p className="mx-auto mt-2 max-w-[42ch] text-sm text-ink-soft">
                Nenhum item disponível nesta categoria no momento.
              </p>
              <button
                type="button"
                onClick={() => setFilter("todos")}
                className="mt-6 inline-flex h-11 items-center rounded-full border border-line-strong px-5 text-sm text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                Ver tudo
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
