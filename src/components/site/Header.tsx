"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, ShoppingBag, Sun, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/providers/CartProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { SITE } from "@/lib/constants";
import { whatsappLink } from "@/lib/format";

const EASE = [0.32, 0.72, 0, 1] as const;

const NAV_LINKS = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#sobre", label: "Sobre" },
  { href: "#festas", label: "Festas" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const { count, open } = useCart();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:pt-6">
        <div className="pointer-events-auto mx-auto max-w-6xl">
          <div
            className={`flex h-16 items-center gap-3 rounded-full px-3 pl-5 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              scrolled ? "glass" : "bg-transparent"
            }`}
          >
            <Link
              href="#topo"
              className="flex min-w-0 items-center gap-2.5"
              aria-label={`${SITE.name} — início`}
            >
              <Image
                src="/brand/logo.png"
                alt=""
                width={96}
                height={96}
                className="size-11 shrink-0 rounded-full object-cover shadow-[var(--shadow-float)] sm:size-12"
                priority
              />
              <span className="hidden min-w-0 sm:block">
                <span className="block truncate font-display text-[15px] leading-tight">
                  {SITE.name}
                </span>
                <span className="block truncate text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                  Camadas de amor
                </span>
              </span>
            </Link>

            <nav className="ml-auto hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-sm text-ink-soft transition-colors duration-300 hover:bg-surface-2 hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-1.5 lg:ml-2">
              <button
                type="button"
                onClick={toggle}
                aria-label={
                  theme === "dark" ? "Usar tema claro" : "Usar tema escuro"
                }
                className="grid size-10 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-surface-2 hover:text-ink"
              >
                {theme === "dark" ? (
                  <Sun className="size-[18px]" strokeWidth={1.5} />
                ) : (
                  <Moon className="size-[18px]" strokeWidth={1.5} />
                )}
              </button>

              <button
                type="button"
                onClick={open}
                className="relative grid size-10 place-items-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-surface-2 hover:text-ink"
                aria-label={`Abrir pedido (${count} itens)`}
              >
                <ShoppingBag className="size-[18px]" strokeWidth={1.5} />
                {count > 0 ? (
                  <span className="absolute right-0.5 top-0.5 grid size-5 place-items-center rounded-full bg-accent text-[10px] font-semibold text-on-accent">
                    {count > 99 ? "99+" : count}
                  </span>
                ) : null}
              </button>

              <a
                href={whatsappLink(
                  `Olá, ${SITE.name}! Gostaria de fazer um pedido.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-10 items-center rounded-full bg-accent px-4 text-sm font-medium text-on-accent transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-accent-strong active:scale-[0.98] sm:inline-flex"
              >
                Pedir no WhatsApp
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                aria-expanded={menuOpen}
                className="relative grid size-10 place-items-center rounded-full text-ink transition-colors duration-300 hover:bg-surface-2 lg:hidden"
              >
                <Menu
                  className={`absolute size-5 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    menuOpen ? "rotate-45 opacity-0" : "rotate-0 opacity-100"
                  }`}
                  strokeWidth={1.5}
                />
                <X
                  className={`absolute size-5 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    menuOpen ? "rotate-0 opacity-100" : "-rotate-45 opacity-0"
                  }`}
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
            className="glass fixed inset-0 z-30 flex flex-col justify-center px-6 lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {[...NAV_LINKS, { href: "#cardapio", label: "Pedir agora" }].map(
                (link, index) => (
                  <motion.a
                    key={`${link.href}-${link.label}`}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 48 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: reduce ? 0 : 0.1 + index * 0.06,
                      duration: reduce ? 0 : 0.5,
                      ease: EASE,
                    }}
                    className="border-b border-line py-4 font-display text-3xl text-ink transition-colors duration-300 hover:text-accent"
                  >
                    {link.label}
                  </motion.a>
                ),
              )}
            </nav>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.4 }}
              className="mt-8 text-sm text-ink-soft"
            >
              @{SITE.instagramHandle} · Camadas de amor, feitas pra você.
            </motion.p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
