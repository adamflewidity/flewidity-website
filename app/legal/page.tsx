import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Legal · Flewidity",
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

export default function LegalPage() {
  return (
    <>
      <SiteHeader alwaysSolid />
      <main className="legal">
        <div className="wrap">
          <h1 className="h2">Legal information</h1>
          <p className="legal-lede">
            Flewidity Ltd provides several products and services. Each one has
            its own terms and privacy policy, listed below. Payments for all of
            them are processed by Stripe, so receipts and card statements show
            &ldquo;Flewidity&rdquo;.
          </p>

          <dl className="legal-details">
            {companyDetails.map((item) => (
              <div key={item.label} style={{ display: "contents" }}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
            <dt>Contact</dt>
            <dd>
              <a href="mailto:hello@flewidity.com">hello@flewidity.com</a>
            </dd>
          </dl>

          <section id="terms" className="legal-block" aria-labelledby="terms-title">
            <h2 id="terms-title">Terms and privacy by product</h2>
            <ul className="legal-products">
              {products.map((product) => (
                <li key={product.name}>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <p className="legal-links">
                    <a href={`${product.site}/terms`}>Terms</a>
                    <a href={`${product.site}/privacy`}>Privacy policy</a>
                  </p>
                  <p>{product.siteLabel}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="privacy" className="legal-block" aria-labelledby="privacy-title">
            <h2 id="privacy-title">Privacy on this website</h2>
            <div className="legal-text">
              <p>
                This website (flewidity.com) does not use cookies or analytics,
                and does not collect personal information unless you email us.
              </p>
              <p>
                If you email us, we use your details only to reply and to keep
                a record of our correspondence. Flewidity Ltd is the data
                controller. You can ask for a copy of your information, or for
                it to be corrected or deleted, by emailing{" "}
                <a href="mailto:hello@flewidity.com">hello@flewidity.com</a>.
              </p>
              <p>
                You also have the right to complain to the Information
                Commissioner’s Office at{" "}
                <a href="https://ico.org.uk">ico.org.uk</a>, although we would
                appreciate the chance to resolve your concern first.
              </p>
              <p>Last updated 30 September 2026</p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
