import { ArrowUpRight, Heart, MessageCircle } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { PARTY_RATES, SITE } from "@/lib/constants";
import { formatPrice, whatsappLink } from "@/lib/format";
import type { Promotion } from "@/lib/types";

export function Hero({ promotion }: { promotion: Promotion | null }) {
  return (
    <section
      id="topo"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 md:pb-28 lg:pt-36"
    >
      <Backdrop />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.2em] text-ink-soft backdrop-blur-md">
              <Heart className="size-3 fill-accent text-accent" strokeWidth={0} />
              Bolos de pote &amp; mousses
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-[clamp(2.8rem,8vw,5rem)] leading-[1.02] tracking-[-0.03em] text-balance">
              {SITE.name}
              <span className="mt-2 block font-script text-[0.62em] font-medium leading-[1.1] tracking-normal text-accent">
                {SITE.tagline}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-ink-soft sm:text-lg">
              Bolos de pote e mousses em porções individuais, feitos em camadas
              e cheios de carinho. Monte seu pedido aqui e finalize pelo
              WhatsApp.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink
                href="#cardapio"
                size="lg"
                icon={<ArrowUpRight className="size-4" strokeWidth={2} />}
              >
                Ver Cardápio
              </ButtonLink>
              <ButtonLink
                href={whatsappLink(`Olá, ${SITE.name}! Quero fazer um pedido.`)}
                variant="ghost"
                size="lg"
                icon={<MessageCircle className="size-4" strokeWidth={2} />}
              >
                Encomendar
              </ButtonLink>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-2 py-2 text-sm text-ink-soft transition-colors duration-300 hover:text-accent"
              >
                <BrandIcon slug="instagram" />
                @{SITE.instagramHandle}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} y={40}>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="bezel rounded-[2.25rem] p-2">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2.25rem-0.5rem)]">
                <Image
                  src="/produtos/bolo-cenoura.jpg"
                  alt="Bolo de pote de cenoura com cobertura de chocolate e granulado"
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#4a2a1f]/60 to-transparent" />
              </div>
            </div>

            <div className="absolute -left-4 top-8 hidden aspect-square w-36 overflow-hidden rounded-[1.5rem] border-4 border-surface shadow-[var(--shadow-lift)] sm:block lg:-left-12 lg:top-24">
              <Image
                src="/produtos/mousse-maracuja.jpg"
                alt="Mousse de maracujá em pote individual"
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>

            <div className="glass relative z-10 mx-auto -mt-8 w-[min(22rem,92%)] rounded-[1.5rem] p-5 sm:absolute sm:-bottom-14 sm:right-0 sm:mx-0 sm:mt-0 lg:-right-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-ink-faint">
                A partir de
              </p>
              <p className="mt-1 font-display text-3xl text-ink">
                {formatPrice(PARTY_RATES.moussePrice)}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                Mousse {formatPrice(PARTY_RATES.moussePrice)} · Bolo de pote{" "}
                {formatPrice(PARTY_RATES.boloPrice)}
              </p>
              <p className="mt-2 text-xs text-ink-faint">
                Aceitamos encomendas para festas
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {promotion ? <PromotionBanner promotion={promotion} /> : null}
    </section>
  );
}

function PromotionBanner({ promotion }: { promotion: Promotion }) {
  return (
    <div className="relative mx-auto mt-16 max-w-6xl px-5 sm:mt-24">
      <Reveal y={20}>
        <div className="glass flex flex-col gap-4 rounded-[1.75rem] p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6">
          <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] text-on-accent">
            Hoje
          </span>
          <div className="min-w-0">
            <p className="font-display text-xl text-ink sm:text-2xl">
              {promotion.title}
            </p>
            {promotion.description ? (
              <p className="mt-1 text-sm text-ink-soft">{promotion.description}</p>
            ) : null}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

/** Auroras rosé + grain. Estático, atrás de tudo, sem GPU loop. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -left-40 -top-32 size-[34rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(244,170,160,0.34),transparent_62%)] blur-2xl" />
      <div className="absolute -right-32 top-24 size-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(176,96,79,0.20),transparent_64%)] blur-2xl" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-canvas" />
    </div>
  );
}
