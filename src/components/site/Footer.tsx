import { MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { SITE } from "@/lib/constants";
import { whatsappLink } from "@/lib/format";

const NAV = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#sobre", label: "Sobre a Delícias no Pote" },
  { href: "#festas", label: "Festas e encomendas" },
  { href: "#contato", label: "Contato" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-2/40">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Image
              src="/brand/logo.png"
              alt={SITE.name}
              width={160}
              height={160}
              className="mb-5 size-24 rounded-full object-cover shadow-[var(--shadow-float)]"
            />
            <p className="font-display text-3xl leading-tight text-ink">
              {SITE.name}
            </p>
            <p className="mt-2 font-script text-2xl text-accent">
              {SITE.tagline}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs uppercase tracking-[0.16em] text-ink-faint">
              Navegue
            </p>
            <ul className="mt-3 space-y-0.5 sm:mt-4 sm:space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-ink-soft transition-colors duration-300 hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.16em] text-ink-faint">
              Contato
            </p>
            <ul className="mt-3 space-y-0.5 text-sm text-ink-soft sm:mt-4 sm:space-y-2.5">
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 transition-colors duration-300 hover:text-accent"
                >
                  <BrandIcon slug="instagram" />@{SITE.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(`Olá, ${SITE.name}! Gostaria de mais informações.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 transition-colors duration-300 hover:text-accent"
                >
                  <MessageCircle className="size-4" strokeWidth={1.5} />
                  Pedir pelo WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-1 border-t border-line pt-4 text-xs text-ink-faint sm:mt-14 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-6">
          <p>
            © {new Date().getFullYear()} {SITE.name}. Todos os direitos
            reservados.
          </p>
          <Link
            href="/admin"
            className="inline-flex min-h-11 w-fit items-center transition-colors duration-300 hover:text-ink"
          >
            Painel administrativo
          </Link>
        </div>
      </div>
    </footer>
  );
}
