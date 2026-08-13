import { PageIntro } from "@/components/layout/page-intro";

export default function FaqPage() {
  return (
    <PageIntro kicker="Help" title="Frequently asked questions">
      <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#111]">Shipping</h2>
      <p>Standard delivery is 3–5 business days in the UK. Express and overnight options are available at checkout. Orders over £150 ship complimentary.</p>
      <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#111]">Returns</h2>
      <p>Unworn pieces with tags may be returned within 14 days. Sale items are final except where faulty.</p>
      <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#111]">Sizing</h2>
      <p>Each product lists available sizes. If you need a fit note, write to hello@elegantie.com with your usual size and we will advise.</p>
      <h2 className="font-[family-name:var(--font-playfair)] text-2xl text-[#111]">Care</h2>
      <p>Follow the care label. Silk and wool pieces are happiest with specialist cleaning.</p>
    </PageIntro>
  );
}
