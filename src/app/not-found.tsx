import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="grid min-h-[100dvh] place-items-center px-5">
      <div className="max-w-md text-center">
        <p className="font-display text-[clamp(4rem,18vw,8rem)] leading-none text-accent">
          404
        </p>
        <h1 className="mt-4 font-display text-3xl text-ink">
          Essa página não está no pote
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          O endereço que você tentou abrir não existe. Volte para o início ou veja
          o cardápio.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Voltar ao início</ButtonLink>
          <Link
            href="/#cardapio"
            className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-sm text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            Ver cardápio
          </Link>
        </div>
      </div>
    </main>
  );
}
