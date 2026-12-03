/**
 * Ícone da marca desenhado em SVG (sem depender de CDN externo), herdando
 * `currentColor`. Hoje só existe o Instagram, que é a rede da loja.
 */
export function BrandIcon({
  slug,
  className = "size-4",
}: {
  slug: "instagram";
  className?: string;
}) {
  if (slug !== "instagram") return null;

  return (
    <svg
      role="img"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 ${className}`}
    >
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
