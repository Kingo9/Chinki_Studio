import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";

export function BrandStory() {
  return <section className="story-section"><div className="page-shell story-inner"><div className="story-flower">✳</div><div className="story-copy"><p className="eyebrow">A SMALL BRAND WITH A BIG HEART</p><h2>Made for the joy<br/>of <em>little things.</em></h2><p>Chinki Studio began with a love for cute little accessories, crafting and making the things we wished we could find. Named after a beloved little companion who stayed close during those creative moments, this studio keeps that love in every detail.</p><Link href="/about" className="text-link">A little more about us <ArrowUpRight size={16}/></Link></div><div className="story-note"><Heart size={20}/><span>Thoughtfully picked.<br/><em>Always with love.</em></span></div></div></section>;
}
