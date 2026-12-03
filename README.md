# Delícias no Pote — Camadas de amor, feitas pra você.

Site e vitrine de pedidos da **Delícias no Pote** (bolos de pote e mousses), com cardápio
dinâmico vindo do Supabase, carrinho que finaliza no WhatsApp e calculadora de encomendas
para festas. Feito a partir do modelo da Clássica Panificadora.

- **Next.js 16** (App Router) + **TypeScript** + **Tailwind CSS v4**
- **Supabase** para banco de dados e login do painel
- **Framer Motion** para animações · **Lucide** para ícones
- Hospedagem gratuita na **Vercel**

---

## 1. Rodando localmente

```bash
npm install
cp .env.example .env.local   # preencha os valores
npm run dev
```

Acesse `http://localhost:3000`.

> **Sem Supabase o site continua funcionando.** Sem as variáveis de ambiente, ele usa o
> cardápio local (`FALLBACK_PRODUCTS` em `src/lib/catalog.ts`, idêntico ao `seed.sql`).

## 2. O que precisa ser preenchido

| O quê | Onde |
| --- | --- |
| **Número do WhatsApp** (DDI + DDD + número, só dígitos, ex.: `5518999999999`) | `NEXT_PUBLIC_WHATSAPP_NUMBER` no `.env.local` e na Vercel |
| Instagram, nome e slogan | `SITE` em `src/lib/constants.ts` |
| Preços e divisão da calculadora de festas | `PARTY_RATES` em `src/lib/constants.ts` |
| Categorias do cardápio | `CATEGORIES` em `src/lib/constants.ts` (e no `check` do `schema.sql`) |
| Cores, fontes e raios | `src/app/globals.css` |
| Fotos dos produtos | `public/produtos/` (ou envie pelo painel `/admin`) |

> **Enquanto o número do WhatsApp não for configurado**, os botões abrem o WhatsApp sem
> contato definido (a pessoa escolhe para quem enviar). Configure antes de publicar.

## 3. Banco de dados (Supabase)

1. Crie um projeto em [supabase.com](https://supabase.com).
2. **SQL Editor > New Query**: execute `schema.sql`.
3. Em outra aba, execute `storage.sql` (bucket público de imagens).
4. Em outra aba, execute `seed.sql` (4 produtos iniciais).
5. Crie seu acesso em **Authentication > Users > Add user** (*Auto Confirm User*), ou edite e
   rode o `create-admin.sql` (troque e-mail e senha antes!).

Variáveis em `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxx
NEXT_PUBLIC_WHATSAPP_NUMBER=5518999999999
```

Tabelas: `products` (título, descrição, preço, categoria `bolos`/`mousses`, imagem, disponível,
destaque) e `promotions` (avisos por dia da semana, exibidos no banner "Hoje"). Leitura
pública; escrita só para usuário logado (RLS).

## 4. Painel administrativo (`/admin`)

Login com e-mail e senha do Supabase. **Cardápio**: criar, editar, ocultar, destacar e excluir
itens (com upload de foto). **Avisos**: banners por dia da semana na home.

## 5. Publicação na Vercel

1. Suba o projeto para o GitHub e importe em [vercel.com/new](https://vercel.com/new).
2. Cadastre as variáveis de ambiente (Production, Preview e Development).
3. Deploy. O cardápio atualiza sozinho a cada 60 segundos.

## 6. Estrutura

```
src
├── app            # layout, home, admin, 404, ícones
├── components
│   ├── admin      # AdminPanel, ProductManager, PromotionManager
│   ├── providers  # CartProvider, ThemeProvider
│   ├── site       # Header, Hero, MenuSection, ProductCard, About,
│   │              # PartyCalculator, ContactSection, Footer, CartWidget
│   └── ui         # Button, Reveal, BrandIcon
└── lib            # catalog, constants, format, order, supabase, storage, types
public
├── brand          # logo.png (circular) e og.jpg (prévia de link)
└── produtos       # fotos dos 4 produtos
```
