import { Heart, MessageCircle } from "lucide-react";
import Image from "next/image";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SITE } from "@/lib/constants";
import { whatsappLink } from "@/lib/format";

export function ContactSection() {
  return (
    <section id="contato" className="relative scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Reveal className="lg:col-span-7">
            <div className="bezel flex h-full flex-col rounded-[var(--radius-card)] p-1.5">
              <div className="flex w-full flex-1 flex-col justify-between gap-8 rounded-[calc(var(--radius-card)-0.375rem)] border border-line bg-surface p-7 sm:p-9">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-ink-faint">
                    <Heart className="size-3.5 fill-accent text-accent" strokeWidth={0} />
                    Fale com a gente
                  </span>
                  <h2 className="mt-4 text-3xl leading-[1.08] tracking-[-0.03em] text-balance md:text-4xl">
                    Vamos adoçar o seu dia?
                  </h2>
                  <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-soft">
                    Escolha os sabores no cardápio e finalize pelo WhatsApp, ou
                    chame a gente para combinar encomendas para festas, retirada
                    e entrega.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <ButtonLink
                    href={whatsappLink(`Olá, ${SITE.name}! Quero fazer um pedido.`)}
                    size="lg"
                    icon={<MessageCircle className="size-4" strokeWidth={2} />}
                  >
                    Chamar no WhatsApp
                  </ButtonLink>
                  <ButtonLink href="#cardapio" variant="ghost" size="lg">
                    Ver cardápio
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>

          <RevealGroup className="grid gap-4 lg:col-span-5 lg:gap-5">
            <RevealItem className="h-full">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-8 rounded-[var(--radius-card)] border border-line bg-surface-2/50 p-6 transition-colors duration-500 hover:border-accent sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <Image
                    src="/brand/logo.png"
                    alt=""
                    width={96}
                    height={96}
                    className="size-16 shrink-0 rounded-full object-cover shadow-[var(--shadow-float)]"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-display text-xl text-ink">
                      @{SITE.instagramHandle}
                    </p>
                    <p className="mt-0.5 text-sm text-ink-soft">
                      Novidades, sabores e encomendas
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 text-sm text-ink transition-colors duration-300 group-hover:text-accent">
                  <BrandIcon slug="instagram" />
                  Seguir no Instagram
                </span>
              </a>
            </RevealItem>
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
