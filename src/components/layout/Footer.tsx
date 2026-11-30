import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";
import { generalWhatsAppLink } from "@/lib/whatsapp";

export function Footer() {
  return <footer className="footer"><div className="page-shell footer-grid">
    <div><Link href="/" className="brand-mark footer-brand">Chinki <span>Studio</span><i>♡</i></Link><p className="footer-note">Little things. Lovely details.<br/>Made to make your everyday feel a little more you.</p></div>
    <div><p className="footer-heading">Explore</p><Link href="/#shop">Shop all</Link><Link href="/about">Our story</Link><Link href="/policies">Shipping & returns</Link></div>
    <div><p className="footer-heading">Say hello</p><a href="https://instagram.com/chinki.studio" target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram</a><a href={generalWhatsAppLink()} target="_blank" rel="noreferrer"><MessageCircle size={15}/> WhatsApp us</a></div>
  </div><div className="page-shell footer-bottom"><span>© {new Date().getFullYear()} Chinki Studio</span><span>Made with love, always ♡</span></div></footer>;
}
