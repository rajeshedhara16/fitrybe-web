import Link from "next/link";
import { SUPPORT_EMAIL } from "../site";
import { Mark, Wordmark } from "./brand";

export function Header() {
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link className="logo" href="/" aria-label="Fitrybe home">
          <Mark />
          <Wordmark />
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href="/#cliques">Cliques</Link>
          <Link href="/#trybes">Trybes</Link>
          <Link href="/#recording">Recording</Link>
          <Link href="/#privacy">Your privacy</Link>
        </nav>
        <Link className="header-support" href="/support">
          Support
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-row">
          <div className="footer-brand">
            <Mark size={34} />
            <p>Made for people who train together.</p>
          </div>
          <nav className="footer-nav" aria-label="Product">
            <h2>Product</h2>
            <Link href="/#cliques">Cliques</Link>
            <Link href="/#trybes">Trybes</Link>
            <Link href="/#recording">Recording</Link>
            <Link href="/#questions">Questions</Link>
          </nav>
          <nav className="footer-nav" aria-label="Help">
            <h2>Help</h2>
            <Link href="/support">Support</Link>
            <Link href="/support#delete-account">Delete your account</Link>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </nav>
          <nav className="footer-nav" aria-label="Legal">
            <h2>Legal</h2>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </nav>
        </div>
        <p className="footer-note">
          © 2026 Fitrybe. Apple Health, Health Connect and the watch brands named on this site
          are trademarks of their owners.
        </p>
      </div>
    </footer>
  );
}
