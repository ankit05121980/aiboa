import { PricingCards } from "./pricing-cards";

export function PricingSection() {
  return (
    <section id="pricing" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider gradient-brand-text">
            Pricing
          </span>
          <h2 className="text-balance mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="text-balance mt-4 text-lg text-muted-foreground">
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
