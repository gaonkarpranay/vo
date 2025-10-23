"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/cart-context";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { items } = useCart();
  const count = items.reduce((n, it) => n + it.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-black/5">
      <div className="container h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button aria-label="Toggle menu" className="md:hidden" onClick={() => setOpen((v) => !v)}>
            <span className="block w-6 h-0.5 bg-black mb-1" />
            <span className="block w-6 h-0.5 bg-black mb-1" />
            <span className="block w-6 h-0.5 bg-black" />
          </button>
          <Link href="/" className="text-2xl font-extrabold tracking-tight">VO TEES</Link>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/men" className="hover:text-[var(--accent)]">Men</Link>
          <Link href="/women" className="hover:text-[var(--accent)]">Women</Link>
          <Link href="/collections" className="hover:text-[var(--accent)]">Collections</Link>
          <Link href="/sale" className="hover:text-[var(--accent)]">Sale</Link>
          <Link href="/about" className="hover:text-[var(--accent)]">About Us</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/account" className="text-sm hover:text-[var(--accent)]">Account</Link>
          <Link href="/cart" className="relative text-sm hover:text-[var(--accent)]">
            Cart
            {count > 0 && (
              <span className="absolute -right-3 -top-2 bg-[var(--accent)] text-white text-[10px] rounded-full px-1.5 py-0.5">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-black/5 bg-white">
          <div className="container py-3 grid gap-2 text-sm">
            <Link href="/men" onClick={() => setOpen(false)}>Men</Link>
            <Link href="/women" onClick={() => setOpen(false)}>Women</Link>
            <Link href="/collections" onClick={() => setOpen(false)}>Collections</Link>
            <Link href="/sale" onClick={() => setOpen(false)}>Sale</Link>
            <Link href="/about" onClick={() => setOpen(false)}>About Us</Link>
          </div>
        </div>
      )}
    </header>
  );
}


