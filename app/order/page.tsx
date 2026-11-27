"use client";

import Link from "next/link";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  tag?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Ceremonial Matcha Latte",
    description: "Matcha premium dengan susu creamy.",
    price: 38000,
    category: "Minuman",
    image:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=700",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Strawberry Matcha",
    description: "Perpaduan matcha dan strawberry segar.",
    price: 42000,
    category: "Minuman",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=700",
  },
  {
    id: 3,
    name: "Matcha Berry Crunch",
    description: "Dessert dengan rasa matcha dan berry.",
    price: 45000,
    category: "Dessert",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700",
    tag: "New",
  },
  {
    id: 4,
    name: "Matcha Brunch Set",
    description: "Paket pilihan untuk menemani harimu.",
    price: 79000,
    category: "Paket",
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700",
  },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export default function OrderPage() {
  const [category, setCategory] = useState("Semua");

  const categories = ["Semua", "Minuman", "Dessert", "Paket"];

  const filteredProducts =
    category === "Semua"
      ? products
      : products.filter((item) => item.category === category);

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A2E22] font-sans scroll-smooth">
      {/* NAVBAR (DISAMAKAN DENGAN HOME) */}
      <header className="sticky top-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#EAE4D9]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#1A3C20] rounded-full flex items-center justify-center text-white font-bold text-xl">
              M
            </div>
            <span className="text-2xl font-bold tracking-tight">
              matcha.
            </span>
          </Link>

          {/* MENU */}
          <nav className="flex items-center gap-6 md:gap-10 text-sm font-semibold">
            <Link href="/" className="hover:text-[#D97706] transition">
              Home
            </Link>
            <Link href="/#about" className="hover:text-[#D97706] transition">
              About
            </Link>
            <Link
              href="/order"
              className="bg-[#1A3C20] text-white px-5 py-2.5 rounded-full hover:bg-[#2C5E35] transition"
            >
              Order Now
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="mx-auto max-w-7xl px-6 py-16">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#D97706]">
            Our Menu
          </p>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-[#1A3C20] md:text-6xl">
            Find Your Favorite
            <span className="text-[#D97706] italic"> Matcha.</span>
          </h1>

          <p className="mt-5 max-w-xl leading-7 text-gray-600">
            Temukan pilihan matcha favoritmu dan nikmati setiap
            momen dengan rasa yang istimewa.
          </p>
        </section>

        {/* CONTENT (TANPA KERANJANG) */}
        <section className="mx-auto max-w-7xl px-6 pb-20">
          {/* CATEGORY FILTER */}
          <div className="mb-8 flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full px-6 py-2 text-sm font-semibold transition ${
                  category === item
                    ? "bg-[#1A3C20] text-white"
                    : "border border-[#EAE4D9] bg-white text-[#1A3C20] hover:bg-[#EAF0E6]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* PRODUCT LIST */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-2xl border border-[#EAE4D9] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="relative h-56 overflow-hidden bg-[#F5F2EB]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />

                  {product.tag && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#1A3C20] px-3 py-1 text-xs font-semibold text-white">
                      {product.tag}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#D97706]">
                    {product.category}
                  </p>

                  <h2 className="text-xl font-bold text-[#1A3C20]">
                    {product.name}
                  </h2>

                  <p className="mt-2 min-h-10 text-sm leading-6 text-gray-500">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="font-bold text-[#1A3C20]">
                      {formatPrice(product.price)}
                    </span>

                    <button
                      onClick={() => alert(`Memilih: ${product.name}`)}
                      className="rounded-full bg-[#1A3C20] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2C5E35]"
                    >
                      Pesan
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER (DISAMAKAN DENGAN HOME) */}
      <footer className="bg-[#1A3C20] text-white py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#1A3C20] font-bold text-xl">
              M
            </div>
            <span className="font-bold text-xl">matcha.</span>
          </div>

          <p className="text-sm text-gray-300 text-center">
            © 2026 Matcha. All Rights Reserved.
          </p>

          <a href="#" className="text-sm hover:text-[#D2E3C8]">
            Back to Top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}