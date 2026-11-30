import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { products, categories } from "@/data/products";

export function FeaturedProducts() {
  return <section className="section shop-section" id="shop"><div className="page-shell">
    <div className="section-heading"><div><p className="eyebrow">THE CHINKI STUDIO EDIT</p><h2>Find your <em>little favourite.</em></h2></div><p className="section-aside">Handmade details,<br/>chosen with love.</p></div>
    {categories.map((category) => <section className="collection-row" key={category.slug} id={category.slug}>
      <div className="collection-heading"><div><p className="eyebrow">EXPLORE THE COLLECTION</p><h3>{category.name}</h3><p>{category.note}</p></div><span>Swipe to explore <b>→</b></span></div>
      <div className="collection-track" aria-label={`${category.name} collection`}>
        {products.filter(p=>p.category===category.name).map((product)=><article className="collection-card" key={product.id}>
          <Link href={`/products/${product.slug}`} className="collection-photo"><Image src={product.image} alt={`${product.name} ${product.category}`} fill sizes="(max-width: 640px) 72vw, 280px"/><span>VIEW DETAILS ↗</span></Link>
          <div className="collection-meta"><div><Link href={`/products/${product.slug}`}>{product.name}</Link><p>Price on request</p></div><a href={`https://wa.me/919323241515?text=${encodeURIComponent(`Hi Chinki Studio! I'm interested in ${product.name}.`)}`} target="_blank" rel="noreferrer" aria-label={`Enquire about ${product.name}`}>↗</a></div>
        </article>)}
      </div>
    </section>)}
    <div className="shop-all-row"><span>MADE WITH CARE · CUSTOM ORDERS WELCOME</span><Link href="/policies">Ordering & delivery info <ArrowUpRight size={15}/></Link></div>
  </div></section>;
}
