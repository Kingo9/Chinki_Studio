import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return <article className="product-card">
    <Link href={`/products/${product.slug}`} className="product-image-wrap">
      <Image src={product.image} alt={`${product.name} – ${product.category}`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="product-image" />
      <span className="product-tag">{product.category}</span>
    </Link>
    <div className="product-meta"><div><Link href={`/products/${product.slug}`} className="product-name">{product.name}</Link><p className="product-price">{product.price ? `₹${product.price}` : "Price on request"}</p></div><Link href={`/products/${product.slug}`} className="product-arrow" aria-label={`View ${product.name}`}>↗</Link></div>
  </article>;
}
