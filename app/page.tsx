import { Hero } from "@/features/landing/hero";
import { Faq } from "@/features/landing/faq";
import { LandingFooter } from "@/features/landing/footer";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Hero />
      <Faq />
      <LandingFooter />
    </div>
  );
}
