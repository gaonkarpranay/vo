import Image from "next/image";
import { getProductBySlug, formatPrice } from "@/lib/products";
import { notFound } from "next/navigation";
import AddToCart from "./sections/add-to-cart";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();

  return (
    <div className="container py-10">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="grid gap-3">
          <div className="relative aspect-square rounded-xl overflow-hidden elevate">
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.images.map((src, i) => (
              <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-black/10">
                <Image src={src} alt={`${product.name} ${i}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="mt-2 text-lg">{formatPrice(product.price)}</p>
          <p className="mt-4 text-black/70 max-w-prose">{product.description}</p>
          <div className="mt-6">
            <AddToCart product={product} />
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="text-xl font-semibold mb-4">Related Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {product.images.slice(0,4).map((src, idx) => (
            <div key={idx} className="rounded-xl overflow-hidden border border-black/10">
              <div className="relative aspect-square">
                <Image src={src} alt="Related" fill className="object-cover" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


