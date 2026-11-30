import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
  return <section className="hero page-shell">
    <div className="hero-copy"><p className="eyebrow"><span/> LITTLE FINDS, BIG FEELINGS</p><h1>Little things.<br/><em>Lovely details.</em></h1><p className="hero-description">Thoughtful little accessories to make your everyday feel a little more you.</p><div className="hero-actions"><Link href="/#shop" className="button button-dark">Explore the collection <ArrowUpRight size={16}/></Link><span className="hero-handnote">picked with love ♡</span></div><div className="hero-bottom-note"><ArrowDown size={15}/> SCROLL TO FIND YOUR FAVOURITE</div></div>
    <div className="hero-art"><div className="hero-image-frame"><Image src="/images/products/lotus-dew.webp" alt="Lotus Dew handmade bag charm by Chinki Studio" fill priority sizes="(max-width: 800px) 100vw, 50vw" className="hero-image"/></div><div className="hero-sticker">a little<br/><em>loveliness</em><br/>for you ♡</div><span className="hero-side-caption">THE EVERYDAY EDIT · EST. 2026</span></div>
  </section>;
}
