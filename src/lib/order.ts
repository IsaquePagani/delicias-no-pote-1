import { formatPrice, whatsappLink } from "./format";
import { SITE } from "./constants";
import type { CartLine } from "./types";

export function buildOrderMessage(lines: CartLine[], extra?: string): string {
  const items = lines
    .map((line, index) => {
      const total = line.price * line.quantity;
      const base = `${index + 1}. ${line.quantity}x ${line.title} — ${formatPrice(total)}`;
      return line.note ? `${base} (${line.note})` : base;
    })
    .join("\n");

  const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);

  return [
    `Olá, ${SITE.name}! Acabei de montar um pedido no site:`,
    "",
    items,
    "",
    `*Total: ${formatPrice(total)}*`,
    extra ? `\n${extra}` : "",
    "Pode me confirmar a disponibilidade e a forma de retirada/entrega?",
  ]
    .filter(Boolean)
    .join("\n");
}

export function orderLink(lines: CartLine[], extra?: string): string {
  return whatsappLink(buildOrderMessage(lines, extra));
}

export function partyOrderLink(details: {
  guests: number;
  bolos: number;
  mousses: number;
  total: number;
}): string {
  const message = [
    `Olá, ${SITE.name}! Quero encomendar potes para uma festa:`,
    "",
    `• Convidados: ${details.guests} pessoas`,
    `• Bolos de pote: ${details.bolos}`,
    `• Mousses: ${details.mousses}`,
    "",
    `*Estimativa: ${formatPrice(details.total)}*`,
    "Podemos combinar os sabores e a data?",
  ].join("\n");

  return whatsappLink(message);
}
