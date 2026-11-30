import Link from "next/link";
import { Instagram, Menu, ShoppingBag } from "lucide-react";
import { generalWhatsAppLink } from "@/lib/whatsapp";

export function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-inner page-shell">
        <Link href="/" className="brand-mark" aria-label="Chinki Studio home">Chinki <span>Studio</span><i>♡</i></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">Home</Link><a href="/#shop">Shop</a><Link href="/about">Our story</Link><Link href="/policies">Info</Link>
        </nav>
        <div className="nav-actions">
          <a className="icon-link instagram-link" href="https://instagram.com/chinki.studio" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19}/></a>
          <a className="nav-order" href={generalWhatsAppLink()} target="_blank" rel="noreferrer"><ShoppingBag size={15}/> Order <span>♡</span></a>
          <a className="mobile-menu" href="/#shop" aria-label="Browse shop"><Menu size={22}/></a>
        </div>
      </div>
    </header>
  );
}
