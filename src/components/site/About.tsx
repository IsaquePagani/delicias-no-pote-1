import { CakeSlice, Gift, Heart, Layers } from "lucide-react";
import Image from "next/image";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

const PILLARS = [
  {
    icon: Layers,
    title: "Camadas generosas",
    text: "Massa, recheio e cobertura em camadas, do primeiro ao último pedacinho.",
  },
  {
    icon: CakeSlice,
    title: "Sabores que todo mundo ama",
    text: "Cenoura com chocolate, chocolate com Ninho, maracujá e limão.",
  },
  {
    icon: Gift,
    title: "Pronto para presentear",
    text: "Cada potinho é individual, prático de levar e perfeito para festas e lembrancinhas.",
  },
];

export function About() {
  return (
    <section id="sobre" className="relative scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <h2 className="text-4xl leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">
            Sobremesas em camadas, feitas com carinho
          </h2>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-soft">
            A Delícias no Pote reúne bolos de pote e mousses em porções
            individuais, prontas para saborear, presentear ou levar para a
            festa. Cada pote é montado pensando em quem vai abrir.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Reveal className="lg:col-span-7">
            <div className="bezel h-full rounded-[var(--radius-card)] p-1.5">
              <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[calc(var(--radius-card)-0.375rem)] sm:min-h-[30rem]">
                <Image
                  src="/produtos/bolo-chocolate-ninho.jpg"
                  alt="Bolo de pote de chocolate com Ninho, em camadas"
                  fill
                  sizes="(max-width: 1024px) 92vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3a2018]/88 via-[#3a2018]/40 to-transparent p-6 pt-24 sm:p-8 sm:pt-32">
                  <p className="max-w-[28ch] font-script text-3xl leading-snug text-[#fff3ee] sm:text-4xl">
                    Camadas de amor, feitas pra você.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <RevealGroup className="grid gap-4 lg:col-span-5 lg:grid-rows-3 lg:gap-5">
            {PILLARS.map((pillar) => (
              <RevealItem key={pillar.title} className="h-full">
                <div className="bezel flex h-full rounded-[var(--radius-card)] p-1.5">
                  <div className="flex w-full items-start gap-4 rounded-[calc(var(--radius-card)-0.375rem)] border border-line bg-surface p-6">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent/12 text-accent">
                      <pillar.icon className="size-5" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-[var(--radius-card)] border border-line bg-surface/60 px-6 py-5 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-2">
              <Heart className="size-4 text-accent" strokeWidth={1.5} />
              Feito com carinho
            </span>
            <span className="inline-flex items-center gap-2">
              <CakeSlice className="size-4 text-accent" strokeWidth={1.5} />
              Porções individuais
            </span>
            <span className="inline-flex items-center gap-2">
              <Gift className="size-4 text-accent" strokeWidth={1.5} />
              Encomendas para festas
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const STRIP = [
  "Bolo de pote",
  "Mousse de maracujá",
  "Mousse de limão",
  "Camadas de amor",
  "Encomendas para festas",
];

export function ValueMarquee() {
  const items = [...STRIP, ...STRIP];
  return (
    <div
      className="relative overflow-hidden border-y border-line py-5"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-10">
            <span className="font-display text-lg text-ink-soft md:text-xl">
              {item}
            </span>
            <span className="size-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
