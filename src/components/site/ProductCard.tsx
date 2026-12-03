"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CakeSlice, IceCreamBowl, Plus, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { formatPrice } from "@/lib/format";
import type { CategoryId, Product } from "@/lib/types";

const CATEGORY_ICON: Record<CategoryId, typeof CakeSlice> = {
  bolos: CakeSlice,
  mousses: IceCreamBowl,
};

const CATEGORY_TINT: Record<CategoryId, string> = {
  bolos: "from-accent/25 to-surface-2",
  mousses: "from-accent-soft/60 to-surface-2",
};

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const reduce = useReducedMotion();
  const { add, lastAdded } = useCart();
  const [imageFailed, setImageFailed] = useState(false);
  const lineId = `${product.id}`;
  const justAdded = lastAdded === lineId;
  const Icon = CATEGORY_ICON[product.category] ?? Sparkles;
  const showImage = Boolean(product.image_url) && !imageFailed;

  return (
    <motion.article
      layout
      initial={reduce ? false : { opacity: 0, y: 26, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
      transition={{
        duration: reduce ? 0 : 0.55,
        delay: reduce ? 0 : Math.min(index, 8) * 0.04,
        ease: [0.32, 0.72, 0, 1],
      }}
      className="group h-full"
    >
      <div className="bezel flex h-full rounded-[var(--radius-card)] p-1.5 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1">
        <div className="flex h-full w-full gap-3.5 rounded-[calc(var(--radius-card)-0.375rem)] border border-line bg-surface p-3 sm:flex-col sm:gap-0 sm:overflow-hidden sm:p-0">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-[14px] sm:aspect-[4/5] sm:size-auto sm:w-full sm:rounded-none">
            {showImage ? (
              <Image
                src={product.image_url as string}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 80px, (max-width: 1024px) 46vw, 23vw"
                onError={() => setImageFailed(true)}
                className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
              />
            ) : (
              <div
                className={`grid h-full w-full place-items-center bg-gradient-to-br ${CATEGORY_TINT[product.category]}`}
              >
                <Icon
                  className="size-8 text-accent/70 sm:size-10"
                  strokeWidth={1.1}
                  aria-hidden="true"
                />
              </div>
            )}

            {product.is_featured ? (
              <span className="absolute left-2 top-2 rounded-full bg-surface/85 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-accent backdrop-blur-md sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.16em]">
                Destaque
              </span>
            ) : null}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:gap-3 sm:p-5">
            <h3 className="font-display text-[17px] leading-snug text-ink sm:text-xl">
              {product.title}
            </h3>
            {product.description ? (
              <p className="line-clamp-2 text-[13px] leading-relaxed text-ink-soft sm:line-clamp-none sm:text-sm">
                {product.description}
              </p>
            ) : null}

            <div className="mt-auto flex flex-wrap items-end justify-between gap-x-2 gap-y-3 pt-1 sm:gap-x-3 sm:pt-2">
              <div>
                <p className="font-display text-lg text-ink sm:text-2xl">
                  {formatPrice(product.price)}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  add({ id: lineId, title: product.title, price: product.price, quantity: 1 })
                }
                aria-label={`Adicionar ${product.title} ao pedido`}
                className={`inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] sm:h-11 sm:px-4 sm:text-sm ${
                  justAdded
                    ? "bg-emerald-600 text-white"
                    : "bg-accent text-on-accent hover:bg-accent-strong"
                }`}
              >
                <Plus
                  className={`size-4 transition-transform duration-500 ${
                    justAdded ? "rotate-90" : "rotate-0"
                  }`}
                  strokeWidth={2}
                />
                {justAdded ? "OK" : "Adicionar"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
