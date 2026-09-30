import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Legal — Flewidity",
  description:
    "Company details for Flewidity Ltd, and the terms and privacy policies for each Flewidity product and service.",
  alternates: { canonical: "/legal" },
};

// Stripe's account-wide Terms/Privacy links point here, because one Stripe
// account bills every Flewidity product. Add a row when a product launches.
const products = [
  {
    name: "Term Seeker",
    description:
      "Lender enquiry software for mortgage and specialist finance brokers.",
    site: "https://www.term-seeker.com",
    siteLabel: "term-seeker.com",
  },
  {
    name: "Flewidity Design",
    description: "Websites for counsellors and therapists.",
    site: "https://design.flewidity.com",
    siteLabel: "design.flewidity.com",
  },
  {
    name: "Flewidity RevTech Solutions",
    description: "Marketing operations and automation consulting.",
    site: "https://revtech.flewidity.com",
    siteLabel: "revtech.flewidity.com",
  },
];

const companyDetails = [
  { label: "Registered name", value: "Flewidity Ltd" },
  {
    label: "Company number",
    value: "16615633 (registered in England and Wales)",
  },
  {
    label: "Registered office",
    value: "71–75 Shelton Street, Covent Garden, London WC2H 9JQ",
  },
  { label: "VAT number", value: "GB525193592" },
];

const linkClass =
  "text-[14px] text-foreground underline underline-offset-4 decoration-border-strong hover:decoration-accent transition-[text-decoration-color] duration-150";

export default function LegalPage() {
  return (
    <>
      <Nav />

      <main className="pt-16">
        {/* ── Intro ────────────────────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-6 py-20 md:py-28">
          <div className="w-8 h-[3px] bg-accent mb-8" />
          <p className="text-xs font-medium tracking-widest uppercase text-muted-light mb-8">
            Legal
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-[1.1] tracking-tight max-w-3xl">
            Legal information
          </h1>
          <p className="mt-8 text-lg text-muted leading-relaxed max-w-2xl">
            Flewidity Ltd provides several products and services. Each one has
            its own terms and privacy policy, listed below. Payments for all of
            them are processed by Stripe, so receipts and card statements show
            &ldquo;Flewidity&rdquo;.
          </p>

          <dl className="mt-12 grid grid-cols-1 sm:grid-cols-[12rem_1fr] gap-x-8 gap-y-3 max-w-2xl text-[15px]">
            {companyDetails.map((item) => (
              <div key={item.label} className="contents">
                <dt className="text-muted">{item.label}</dt>
                <dd className="text-foreground mb-3 sm:mb-0">{item.value}</dd>
              </div>
            ))}
            <dt className="text-muted">Contact</dt>
            <dd>
              <a href="mailto:hello@flewidity.com" className={linkClass}>
                hello@flewidity.com
              </a>
            </dd>
          </dl>
        </section>

        {/* ── Products ─────────────────────────────────────────────────── */}
        <section id="terms" className="border-t border-border bg-subtle">
          <div className="max-w-5xl mx-auto px-6 py-20 md:py-28">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-12">
              Terms &amp; privacy by product
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {products.map((product) => (
                <div
                  key={product.name}
                  className="border-t border-border-strong pt-8 flex flex-col"
                >
                  <h2 className="text-xl font-semibold text-foreground mb-3 leading-snug">
                    {product.name}
                  </h2>
                  <p className="text-[15px] text-muted leading-relaxed md:flex-1">
                    {product.description}
                  </p>
                  <ul className="mt-6 flex flex-col gap-2" role="list">
                    <li>
                      <a href={`${product.site}/terms`} className={linkClass}>
                        Terms
                      </a>
                    </li>
                    <li>
                      <a href={`${product.site}/privacy`} className={linkClass}>
                        Privacy policy
                      </a>
                    </li>
                  </ul>
                  <p className="mt-4 text-[13px] text-muted-light">
                    {product.siteLabel}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── This website ─────────────────────────────────────────────── */}
        <section id="privacy" className="border-t border-border">
          <div className="max-w-5xl mx-auto px-6 py-20 md:py-28">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-12">
              Privacy on this website
            </p>
            <div className="max-w-2xl space-y-4 text-[15px] text-muted leading-relaxed">
              <p>
                This website (flewidity.com) does not use cookies or analytics,
                and does not collect personal information unless you email us.
              </p>
              <p>
                If you email us, we use your details only to reply and to keep
                a record of our correspondence. Flewidity Ltd is the data
                controller. You can ask for a copy of your information, or for
                it to be corrected or deleted, by emailing{" "}
                <a href="mailto:hello@flewidity.com" className={linkClass}>
                  hello@flewidity.com
                </a>
                .
              </p>
              <p>
                You also have the right to complain to the Information
                Commissioner&apos;s Office at{" "}
                <a href="https://ico.org.uk" className={linkClass}>
                  ico.org.uk
                </a>
                , although we would appreciate the chance to resolve your
                concern first.
              </p>
              <p className="text-[13px] text-muted-light pt-4">
                Last updated 30 September 2026
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
