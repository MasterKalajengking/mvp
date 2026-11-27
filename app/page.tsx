'use client';

import Link from 'next/link';

const NEWS = [
  {
    title: 'Our Brand',
    description: 'Kenali cerita dan perjalanan Matcha.',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Sertifikasi',
    description: 'Informasi standar dan kualitas produk kami.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Behind The Scenes',
    description: 'Melihat proses pembuatan Matcha setiap hari.',
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=400&q=80',
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#FDFBF7] text-[#1A2E22] font-sans overflow-x-clip scroll-smooth">

      {/* BACKGROUND PNG - MULAI DI BAWAH HEADER */}
      <div className="fixed top-[76px] left-0 right-0 bottom-0 z-0 pointer-events-none overflow-hidden">

        <img
          src="/images/matcha.png"
          alt=""
          className="absolute inset-0 w-full h-full object-contain blur-sm scale-90 opacity-100"
        />

        {/* OVERLAY BACKGROUND */}
        <div className="absolute inset-0 bg-[#FDFBF7]/10" />

      </div>

      {/* SEMUA KONTEN WEBSITE */}
      <div className="relative z-10">

        {/* NAVBAR */}
        <header className="sticky top-0 z-50 bg-[#FDFBF7] border-b border-[#EAE4D9]">

          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

            {/* LOGO */}
            <a href="#home" className="flex items-center gap-3">
              <img
                src="/images/matcha.png"
                alt="Logo Matcha"
                className="w-11 h-11 rounded-full object-cover"
              />

              <span className="text-2xl font-bold tracking-tight">
                Matcha Na TeWe 
              </span>
            </a>

            {/* MENU */}
            <nav className="flex items-center gap-6 md:gap-10 text-sm font-semibold">

              <a href="#home" className="hover:text-[#D97706] transition">
                Home
              </a>

              <a href="#about" className="hover:text-[#D97706] transition">
                About
              </a>

              <Link
                href="/order"
                className="bg-[#1A3C20] text-white px-5 py-2.5 rounded-full hover:bg-[#2C5E35] transition"
              >
                Order Now
              </Link>

            </nav>
          </div>
        </header>

        {/* HOME / HERO */}
        <main id="home" className="max-w-7xl mx-auto px-6">

          <section className="mt-8 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            {/* INFORMASI */}
            <div className="py-8">

              <span className="text-[#D97706] font-bold text-sm uppercase tracking-widest">
                Freshly Whisked Daily
              </span>

              <h1 className="text-5xl md:text-7xl font-extrabold text-[#1A3C20] mt-5 leading-tight">
                Matcha mood,
                <br />

                <span className="text-[#D97706] italic">
                  delivered.
                </span>
              </h1>

              <p className="mt-6 text-gray-700 leading-relaxed max-w-lg">
                Nikmati pengalaman matcha premium dengan cita rasa
                autentik. Mulai dari minuman segar, dessert lembut,
                hingga menu favorit yang dibuat khusus untukmu.
              </p>

              {/* TOMBOL AKSI */}
              <div className="flex flex-wrap gap-4 mt-8">

                <Link
                  href="/order"
                  className="bg-[#1A3C20] text-white px-7 py-3.5 rounded-full font-semibold hover:bg-[#2C5E35] transition"
                >
                  Order Now →
                </Link>

                <a
                  href="#about"
                  className="border border-[#1A3C20] text-[#1A3C20] px-7 py-3.5 rounded-full font-semibold hover:bg-[#EAF0E6] transition"
                >
                  About Us
                </a>

              </div>

              {/* STATISTIK */}
              <div className="flex gap-8 mt-12">

                <div>
                  <h3 className="text-2xl font-bold text-[#1A3C20]">
                    100%
                  </h3>

                  <p className="text-xs text-gray-600 mt-1">
                    Matcha Experience
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#1A3C20]">
                    Fresh
                  </h3>

                  <p className="text-xs text-gray-600 mt-1">
                    Made Every Day
                  </p>
                </div>

              </div>
            </div>

            {/* FOTO HERO */}
            <div className="relative">

              <div className="absolute -top-5 -right-5 w-32 h-32 bg-[#D2E3C8] rounded-full -z-10" />

              <img
                src="https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=1000&q=80"
                alt="Premium Matcha"
                className="w-full h-[420px] md:h-[540px] object-cover rounded-[40px] shadow-xl"
              />

              <div className="absolute bottom-6 left-6 bg-white/95 p-4 rounded-2xl shadow-lg">

                <p className="font-bold text-[#1A3C20]">
                  Premium Matcha
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  A little cup of happiness 🍵
                </p>

              </div>
            </div>

          </section>

          {/* NEWS */}
          <section className="mt-24 md:mt-32 text-center">

            <span className="text-[#D97706] text-xs font-bold uppercase tracking-[0.25em]">
              Discover More
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#1A3C20] mt-3">
              News & Information
            </h2>

            <p className="text-gray-600 text-sm mt-3 max-w-xl mx-auto">
              Kenali lebih dekat brand, kualitas, dan perjalanan
              produk Matcha kami.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 mt-12 max-w-4xl mx-auto">

              {NEWS.map((news) => (

                <div
                  key={news.title}
                  className="flex flex-col items-center group"
                >

                  <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-[#D2E3C8] shadow-md group-hover:scale-105 transition duration-300">

                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover"
                    />

                  </div>

                  <h3 className="font-bold text-lg mt-5 text-[#1A3C20]">
                    {news.title}
                  </h3>

                  <p className="text-sm text-gray-600 mt-2 max-w-[220px]">
                    {news.description}
                  </p>

                  <a
                    href="#about"
                    className="text-[#D97706] text-sm font-semibold mt-4 hover:underline"
                  >
                    Read More →
                  </a>

                </div>

              ))}

            </div>
          </section>

          {/* ABOUT */}
          <section
            id="about"
            className="mt-28 md:mt-36 mb-20 scroll-mt-28"
          >

            <div className="bg-[#D2E3C8]/85 backdrop-blur-sm rounded-[35px] p-8 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

              <div>

                <span className="text-[#1A3C20] text-xs font-bold uppercase tracking-widest">
                  About Our Brand
                </span>

                <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A3C20] mt-4">
                  More Than Just Matcha.
                </h2>

                <p className="text-[#3A5342] leading-relaxed mt-5">
                  Matcha hadir untuk memberikan pengalaman menikmati
                  matcha yang menyenangkan. Kami menghadirkan pilihan
                  minuman dan makanan dengan tampilan menarik serta
                  cita rasa yang istimewa.
                </p>

                <Link
                  href="/order"
                  className="inline-block mt-7 bg-[#1A3C20] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#2C5E35] transition"
                >
                  Explore Menu →
                </Link>

              </div>

              <img
                src="https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80"
                alt="Matcha Experience"
                className="w-full h-72 md:h-80 object-cover rounded-3xl shadow-md"
              />

            </div>
          </section>

        </main>

        {/* FOOTER */}
        <footer className="bg-[#1A3C20] text-white py-10 px-6">

          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">

            <div className="flex items-center gap-3">

              <img
                src="/images/matcha.png"
                alt="Logo Matcha"
                className="w-10 h-10 rounded-full object-cover bg-white"
              />

              <span className="font-bold text-xl">
                matcha.
              </span>

            </div>

            <p className="text-sm text-gray-300 text-center">
              © 2026 Matcha. All Rights Reserved.
            </p>

            <a
              href="#home"
              className="text-sm hover:text-[#D2E3C8]"
            >
              Back to Top ↑
            </a>

          </div>
        </footer>

      </div>
    </div>
  );
}