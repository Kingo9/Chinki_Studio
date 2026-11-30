import type { Product } from "@/data/products";

// India country code + number, digits only.
export const WHATSAPP_NUMBER = "919323241515";

export function productWhatsAppLink(product: Product) {
  const price = product.price ? `Price: ₹${product.price}` : "Please share the price";
  const message = [
    "Hi Chinki Studio! ♡",
    "I'd love to know more about this product:",
    `Product: ${product.name}`,
    `Category: ${product.category}`,
    price,
    "Is this available? Please share the ordering details!"
  ].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function generalWhatsAppLink() {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Chinki Studio! ♡ I'd love to know more about your accessories.")}`;
}
