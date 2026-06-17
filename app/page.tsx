import { AnnouncementBar } from "@/components/announcement-bar";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Integrations } from "@/components/integrations";
import { Stats } from "@/components/stats";
import { Features } from "@/components/features";
import { ProductDemo } from "@/components/product-demo";
import { Pricing } from "@/components/pricing";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";
import { ChatWidget } from "@/components/chat-widget";
import { ScrollAnimations } from "@/components/scroll-animations";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Nav />
      <main>
        <Hero />
        <Integrations />
        <Stats />
        <Features />
        <ProductDemo />
        <Testimonials />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <ChatWidget />
      <ScrollAnimations />
    </>
  );
}
