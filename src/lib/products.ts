export type Product = {
  slug: string;
  name: string;
  price: number; // cents
  colors: string[]; // color names
  sizes: ("XS"|"S"|"M"|"L"|"XL"|"XXL")[];
  images: string[]; // absolute or public path
  category: "men" | "women" | "collections";
  description: string;
};

export const products: Product[] = [
  {
    slug: "essential-tee",
    name: "Essential Tee",
    price: 2900,
    colors: ["Black", "White", "Heather Grey", "Brick Red"],
    sizes: ["S", "M", "L", "XL"],
    category: "collections",
    images: [
      "https://images.unsplash.com/photo-1520974760502-c51586c110b3?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1400&auto=format&fit=crop"
    ],
    description: "Mid-weight cotton jersey with a soft hand and durable neckline."
  },
  {
    slug: "sport-tee",
    name: "Sport Tee",
    price: 3400,
    colors: ["Black", "White", "Navy"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "men",
    images: [
      "https://images.unsplash.com/photo-1520975934757-33cbdc7347e0?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520975929322-38ead4b49a1c?q=80&w=1400&auto=format&fit=crop"
    ],
    description: "Performance knit with moisture wicking and stretch."
  },
  {
    slug: "everyday-tee",
    name: "Everyday Tee",
    price: 2600,
    colors: ["White", "Sand", "Olive"],
    sizes: ["XS", "S", "M", "L", "XL"],
    category: "women",
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1400&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520974760502-c51586c110b3?q=80&w=1400&auto=format&fit=crop"
    ],
    description: "Relaxed silhouette with a drapey fit for everyday comfort."
  }
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}


