"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { ButtonLink } from "@/components/ui/Button";
import { formatPrice } from "@/lib/format";
import { orderLink } from "@/lib/order";

const EASE = [0.32, 0.72, 0, 1] as const;

export function CartWidget() {
  const { lines, count, total, isOpen, open, close, setQuantity, remove, clear } =
    useCart();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  return (
    <>
      <AnimatePresence>
        {count > 0 && !isOpen ? (
          <motion.button
            key="fab"
            type="button"
            onClick={open}
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
            whileHover={reduce ? undefined : { y: -3 }}
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-3 rounded-full bg-accent py-3 pl-5 pr-4 text-on-accent shadow-[0_18px_40px_-16px_var(--color-accent)] transition-colors duration-500 hover:bg-accent-strong sm:bottom-8 sm:right-8"
            aria-label={`Abrir pedido com ${count} itens`}
          >
            <ShoppingBag className="size-5" strokeWidth={1.5} />
            <span className="text-sm font-medium">Ver pedido</span>
            <span className="grid size-7 place-items-center rounded-full bg-black/15 text-xs font-semibold tabular-nums">
              {count}
            </span>
          </motion.button>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen ? (
          <div className="fixed inset-0 z-50">
            <motion.button
              type="button"
              aria-label="Fechar pedido"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3 }}
              className="absolute inset-0 bg-[#2e1b0e]/45 backdrop-blur-sm"
            />

            <motion.aside
              role="dialog"
              aria-label="Seu pedido"
              initial={reduce ? { opacity: 0 } : { x: "100%" }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
              className="glass absolute inset-y-0 right-0 flex w-full max-w-md flex-col rounded-l-[2rem] sm:rounded-l-[2rem]"
            >
              <header className="flex items-center justify-between gap-4 px-6 py-5">
                <div>
                  <h2 className="font-display text-2xl text-ink">Seu pedido</h2>
                  <p className="text-xs text-ink-soft">
                    {count === 1 ? "1 item" : `${count} itens`} ·{" "}
                    {formatPrice(total)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Fechar"
                  className="grid size-10 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-surface-2 hover:text-ink"
                >
                  <X className="size-5" strokeWidth={1.5} />
                </button>
              </header>

              {lines.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                  <span className="grid size-14 place-items-center rounded-full bg-surface-2 text-accent">
                    <ShoppingBag className="size-6" strokeWidth={1.5} />
                  </span>
                  <p className="font-display text-xl text-ink">
                    Seu pedido está vazio
                  </p>
                  <p className="text-sm text-ink-soft">
                    Escolha itens no cardápio para montar a encomenda.
                  </p>
                  <ButtonLink href="#cardapio" onClick={close} variant="ghost">
                    Ver cardápio
                  </ButtonLink>
                </div>
              ) : (
                <>
                  <ul className="flex-1 space-y-3 overflow-y-auto px-4 pb-4">
                    {lines.map((line) => (
                      <li
                        key={line.id}
                        className="rounded-[var(--radius-input)] border border-line bg-surface/70 p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="font-medium text-ink">{line.title}</p>
                          <button
                            type="button"
                            onClick={() => remove(line.id)}
                            aria-label={`Remover ${line.title}`}
                            className="shrink-0 text-ink-faint transition-colors duration-300 hover:text-red-600"
                          >
                            <Trash2 className="size-4" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center gap-1 rounded-full border border-line">
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(line.id, line.quantity - 1)
                              }
                              aria-label="Diminuir quantidade"
                              className="grid size-8 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-surface-2 hover:text-ink"
                            >
                              −
                            </button>
                            <span className="w-6 text-center text-sm tabular-nums">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(line.id, line.quantity + 1)
                              }
                              aria-label="Aumentar quantidade"
                              className="grid size-8 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-surface-2 hover:text-ink"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-sm text-ink tabular-nums">
                            {formatPrice(line.price * line.quantity)}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <footer className="space-y-3 border-t border-line px-6 py-5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-ink-soft">Total</span>
                      <span className="font-display text-2xl text-ink tabular-nums">
                        {formatPrice(total)}
                      </span>
                    </div>
                    <ButtonLink
                      href={orderLink(lines)}
                      size="lg"
                      className="w-full"
                      icon={<MessageCircle className="size-4" strokeWidth={2} />}
                    >
                      Finalizar Pedido
                    </ButtonLink>
                    <button
                      type="button"
                      onClick={clear}
                      className="w-full py-1 text-xs text-ink-faint underline-offset-4 transition-colors duration-300 hover:text-ink hover:underline"
                    >
                      Esvaziar pedido
                    </button>
                  </footer>
                </>
              )}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
