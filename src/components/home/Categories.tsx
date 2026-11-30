import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/products";

export function Categories() {
  return <section className="section page-shell" id="categories"><div className="section-heading"><div><p className="eyebrow">A LITTLE SOMETHING FOR EVERYONE</p><h2>Find your <em>kind of pretty.</em></h2></div><p className="section-aside">The little details that make<br/>your things feel like yours.</p></div><div className="category-grid">{categories.map((category, index) => <Link href={`/#shop`} className={`category-card category-${index + 1}`} key={category.slug}><div className="category-image"><Image src={category.image} alt={category.name} fill sizes="(max-width: 700px) 90vw, 33vw"/></div><div className="category-copy"><div><h3>{category.name}</h3><p>{category.note}</p></div><span><ArrowUpRight size={18}/></span></div></Link>)}</div></section>;
}
