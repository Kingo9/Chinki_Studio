import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Heart } from "lucide-react";
import { products } from "@/data/products";
import { productWhatsAppLink } from "@/lib/whatsapp";

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return <main className="inner-page page-shell"><Link href="/#shop" className="back-link"><ArrowLeft size={15}/> Back to the little collection</Link><div className="product-detail"><div className="detail-image"><Image src={product.image} alt={product.name} fill priority sizes="(max-width: 800px) 100vw, 55vw"/></div><div className="detail-copy"><p className="eyebrow">{product.category.toUpperCase()} · CHINKI STUDIO</p><h1>{product.name}</h1><p className="detail-price">{product.price ? `₹${product.price}` : "Price on request"}</p><p className="detail-description">{product.description}</p><div className="detail-divider"/><p className="detail-small"><Heart size={15}/> A little detail, picked with love.</p><a className="button button-dark detail-order" href={productWhatsAppLink(product)} target="_blank" rel="noreferrer">Enquire & order on WhatsApp <ArrowUpRight size={16}/></a><p className="detail-footnote">We'll confirm availability, pricing and delivery details with you on WhatsApp.</p></div></div></main>;
}
