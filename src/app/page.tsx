import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1520975934757-33cbdc7347e0?q=80&w=2069&auto=format&fit=crop"
            alt="Lifestyle tees hero"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="relative container py-28 md:py-40 text-white">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight fade-in-up">
            Custom Tees for Every Story
          </h1>
          <p className="mt-4 max-w-xl text-white/90">
            Minimal, bold, and built to last. Designed for movement and moments.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/men" className="btn btn-primary elevate">Shop Men</Link>
            <Link href="/women" className="btn btn-outline">Shop Women</Link>
            <Link href="/collections" className="btn btn-outline">New Arrivals</Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container py-16">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { href: "/men", title: "Men", img: "https://images.unsplash.com/photo-1520975934757-33cbdc7347e0?q=80&w=1200&auto=format&fit=crop" },
            { href: "/women", title: "Women", img: "https://images.unsplash.com/photo-1520975929322-38ead4b49a1c?q=80&w=1200&auto=format&fit=crop" },
            { href: "/collections", title: "Collections", img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop" },
            { href: "/sale", title: "Sale", img: "https://images.unsplash.com/photo-1520974760502-c51586c110b3?q=80&w=1200&auto=format&fit=crop" }
          ].map((c) => (
            <Link key={c.title} href={c.href} className="group relative aspect-[4/5] rounded-xl overflow-hidden elevate">
              <Image src={c.img} alt={c.title} fill className="object-cover transition scale-105 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white font-semibold text-lg">{c.title}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending slider */}
      <section className="container py-4">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-bold">Trending Now</h2>
          <Link href="/collections" className="text-sm hover:text-[var(--accent)]">View all</Link>
        </div>
        <div className="relative overflow-x-auto no-scrollbar">
          <div className="grid auto-cols-[70%] sm:auto-cols-[45%] md:auto-cols-[25%] grid-flow-col gap-4 pb-4">
            {[1,2,3,4,5,6].map((i) => (
              <div key={i} className="rounded-xl border border-black/10 overflow-hidden elevate bg-white">
                <div className="relative aspect-square">
                  <Image src={`https://images.unsplash.com/photo-1520974760502-c51586c110b3?q=80&w=1000&auto=format&fit=crop`} alt={`Trending ${i}`} fill className="object-cover" />
                </div>
                <div className="p-3">
                  <p className="font-medium">Essential Tee {i}</p>
                  <p className="text-sm text-black/70">$29</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container py-16">
        <h2 className="text-2xl font-bold mb-6">What Customers Say</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {["Best fit ever.", "Quality is amazing.", "Love the color options."].map((t, idx) => (
            <blockquote key={idx} className="rounded-xl border border-black/10 p-6 bg-white elevate">
              <p className="text-lg">“{t}”</p>
              <p className="mt-2 text-sm text-black/70">— Verified Buyer</p>
            </blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
