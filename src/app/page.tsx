import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { BrandStory } from "@/components/home/BrandStory";
import { generalWhatsAppLink } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export default function HomePage() {
  return <main><Hero/><div className="marquee" aria-label="Little things, lovely details"><span>♡ LITTLE THINGS, LOVELY DETAILS&nbsp;&nbsp; ✳ &nbsp;&nbsp; MADE WITH LOVE&nbsp;&nbsp; ♡ &nbsp;&nbsp; LITTLE THINGS, LOVELY DETAILS&nbsp;&nbsp; ✳ &nbsp;&nbsp; MADE WITH LOVE&nbsp;&nbsp; </span></div><Categories/><FeaturedProducts/><BrandStory/><section className="contact-strip"><div className="page-shell contact-inner"><div><p className="eyebrow">HAVE A LITTLE QUESTION?</p><h2>We're just a <em>message away.</em></h2></div><a href={generalWhatsAppLink()} target="_blank" rel="noreferrer" className="button button-dark"><MessageCircle size={16}/> Chat with us on WhatsApp</a></div></section></main>;
}
