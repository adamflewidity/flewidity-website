import Link from "next/link";
import { EMAIL } from "./content";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-in">
        <p className="footer-company">
          Flewidity Ltd. Company no. 16615633, registered in England and Wales.
          <br />
          71–75 Shelton Street, Covent Garden, London WC2H 9JQ
        </p>
        <nav aria-label="Footer" className="footer-links">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <Link href="/legal">Legal</Link>
        </nav>
      </div>
    </footer>
  );
}
