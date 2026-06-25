import { PricingCards } from "./pricing-cards";

export function PricingSection() {
  return (
    <section id="pricing" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="gradient-brand-text text-sm font-semibold tracking-wider uppercase">
            Pricing
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="text-muted-foreground mt-4 text-lg text-balance">
            Start free and scale as you grow. Every plan includes our premium,
            conversational analytics experience.
          </p>
        </div>
        <div className="mt-14">
          <PricingCards />
        </div>
      </div>
    </section>
  );
}
