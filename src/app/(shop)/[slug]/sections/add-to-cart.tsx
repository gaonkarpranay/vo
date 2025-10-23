"use client";

import { useState } from "react";
import { Product } from "@/lib/products";
import { useCart } from "@/context/cart-context";

export default function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);

  return (
    <div className="space-y-4">
      <div>
        <div className="text-sm font-medium mb-2">Color</div>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`px-3 py-1.5 rounded-full border text-sm ${color === c ? "border-[var(--accent)] text-[var(--accent)]" : "border-black/15"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="text-sm font-medium mb-2">Size</div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`px-3 py-1.5 rounded-full border text-sm ${size === s ? "border-[var(--accent)] text-[var(--accent)]" : "border-black/15"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center border border-black/10 rounded-full overflow-hidden">
          <button className="px-3 py-1" onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
          <div className="px-3 py-1 min-w-8 text-center">{qty}</div>
          <button className="px-3 py-1" onClick={() => setQty((q) => q + 1)}>+</button>
        </div>
        <button
          className="btn btn-primary elevate"
          onClick={() =>
            addItem({
              slug: product.slug,
              name: product.name,
              price: product.price,
              quantity: qty,
              color,
              size,
              image: product.images[0]
            })
          }
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}


