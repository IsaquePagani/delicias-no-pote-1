"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CakeSlice, IceCreamBowl, Minus, Plus, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PARTY_RATES } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { partyOrderLink } from "@/lib/order";

const MIN = 5;
const MAX = 200;
const STEP = 5;

export function PartyCalculator() {
  const [guests, setGuests] = useState(30);
  const reduce = useReducedMotion();

  const plan = useMemo(() => {
    const pots = Math.round(guests * PARTY_RATES.potsPerGuest);
    const bolos = Math.round(pots * PARTY_RATES.boloShare);
    const mousses = pots - bolos;
    const boloCost = bolos * PARTY_RATES.boloPrice;
    const mousseCost = mousses * PARTY_RATES.moussePrice;
    return {
      pots,
      bolos,
      mousses,
      boloCost,
      mousseCost,
      total: boloCost + mousseCost,
    };
  }, [guests]);

  const set = (value: number) =>
    setGuests(Math.min(MAX, Math.max(MIN, Math.round(value / STEP) * STEP)));

  return (
    <section id="festas" className="relative scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <h2 className="text-4xl leading-[1.05] tracking-[-0.03em] text-balance md:text-5xl">
            Quantas pessoas vão à sua festa?
          </h2>
          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-soft">
            Ajuste o número de convidados e a gente calcula quantos potes
            encomendar. Depois é só enviar o kit pronto pelo WhatsApp.
          </p>
        </div>

        <Reveal y={36}>
          <div className="bezel mt-12 rounded-[2rem] p-1.5">
            <div className="grid gap-8 rounded-[calc(2rem-0.375rem)] border border-line bg-surface p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
              <div>
                <label
                  htmlFor="convidados"
                  className="text-sm font-medium text-ink"
                >
                  Convidados
                </label>
                <p className="mt-1 text-xs text-ink-faint">
                  De {MIN} a {MAX} pessoas
                </p>

                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => set(guests - STEP)}
                    disabled={guests <= MIN}
                    aria-label="Diminuir convidados"
                    className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong text-ink transition-colors duration-300 hover:border-accent hover:text-accent active:scale-[0.96] disabled:pointer-events-none disabled:opacity-40"
                  >
                    <Minus className="size-5" strokeWidth={1.5} />
                  </button>

                  <div className="relative flex-1">
                    <input
                      id="convidados"
                      type="range"
                      min={MIN}
                      max={MAX}
                      step={STEP}
                      value={guests}
                      onChange={(event) => set(Number(event.target.value))}
                      style={
                        {
                          "--party-progress": `${((guests - MIN) / (MAX - MIN)) * 100}%`,
                        } as React.CSSProperties
                      }
                      className="party-range w-full"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => set(guests + STEP)}
                    disabled={guests >= MAX}
                    aria-label="Aumentar convidados"
                    className="grid size-12 shrink-0 place-items-center rounded-full border border-line-strong text-ink transition-colors duration-300 hover:border-accent hover:text-accent active:scale-[0.96] disabled:pointer-events-none disabled:opacity-40"
                  >
                    <Plus className="size-5" strokeWidth={1.5} />
                  </button>
                </div>

                <motion.div
                  key={guests}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduce ? 0 : 0.35, ease: [0.32, 0.72, 0, 1] }}
                  className="mt-8 flex items-end gap-3"
                >
                  <span className="font-display text-[clamp(3.5rem,12vw,6rem)] leading-[0.9] text-ink tabular-nums">
                    {guests}
                  </span>
                  <span className="mb-2 inline-flex items-center gap-2 text-sm text-ink-soft">
                    <Users className="size-4" strokeWidth={1.5} />
                    pessoas
                  </span>
                </motion.div>

                <p className="mt-6 text-xs leading-relaxed text-ink-faint">
                  Referência: 1 pote por pessoa, metade bolo de pote e metade
                  mousse. Ajustamos sabores e quantidades com você.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <ResultTile
                    icon={<CakeSlice className="size-4" strokeWidth={1.75} />}
                    label="Bolos de pote"
                    value={`${plan.bolos}`}
                    detail={`${formatPrice(PARTY_RATES.boloPrice)} cada`}
                    total={formatPrice(plan.boloCost)}
                  />
                  <ResultTile
                    icon={<IceCreamBowl className="size-4" strokeWidth={1.75} />}
                    label="Mousses"
                    value={`${plan.mousses}`}
                    detail={`${formatPrice(PARTY_RATES.moussePrice)} cada`}
                    total={formatPrice(plan.mousseCost)}
                  />
                </div>

                <div>
                  <div className="rounded-[var(--radius-input)] border border-line bg-surface-2/60 p-5">
                    <p className="text-sm text-ink-soft">
                      Estimativa · {plan.pots} potes
                    </p>
                    <p className="mt-1 font-display text-4xl text-ink tabular-nums">
                      {formatPrice(plan.total)}
                    </p>
                    <p className="mt-2 text-xs text-ink-faint">
                      Entrega, retirada e data combinadas direto pelo WhatsApp.
                    </p>
                  </div>

                  <ButtonLink
                    href={partyOrderLink({
                      guests,
                      bolos: plan.bolos,
                      mousses: plan.mousses,
                      total: plan.total,
                    })}
                    size="lg"
                    className="mt-4 w-full"
                  >
                    Encomendar este kit
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ResultTile({
  icon,
  label,
  value,
  detail,
  total,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  detail: string;
  total: string;
}) {
  return (
    <div className="rounded-[var(--radius-input)] border border-line bg-surface-2/40 p-5">
      <div className="flex items-center gap-2 text-ink-soft">
        {icon}
        <span className="text-xs uppercase tracking-[0.16em]">{label}</span>
      </div>
      <p className="mt-3 font-display text-3xl text-ink tabular-nums">{value}</p>
      <p className="mt-1 text-xs text-ink-faint">{detail}</p>
      <p className="mt-4 text-sm font-medium text-accent tabular-nums">
        {total}
      </p>
    </div>
  );
}
