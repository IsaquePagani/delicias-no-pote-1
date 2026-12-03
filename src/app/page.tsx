import { About, ValueMarquee } from "@/components/site/About";
import { CartWidget } from "@/components/site/CartWidget";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { MenuSection } from "@/components/site/MenuSection";
import { PartyCalculator } from "@/components/site/PartyCalculator";
import { ContactSection } from "@/components/site/ContactSection";
import { getProducts, getPromotions, promotionForDay } from "@/lib/catalog";

export const revalidate = 60;

export default async function HomePage() {
  const [products, promotions] = await Promise.all([
    getProducts(),
    getPromotions(),
  ]);

  return (
    <div className="min-h-[100dvh]">
      <Header />
      <main>
        <Hero promotion={promotionForDay(promotions, new Date().getDay())} />
        <MenuSection products={products} />
        <About />
        <ValueMarquee />
        <PartyCalculator />
        <ContactSection />
      </main>
      <Footer />
      <CartWidget />
    </div>
  );
}
