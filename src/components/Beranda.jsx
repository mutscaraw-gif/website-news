import { useState } from "react";
import { Link } from "react-router-dom";

export default function Beranda() {
  return (
    <div className="font-sans antialiased">
      <section className="bg-gray-50  min-h-screen w-screen">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-12 lg:py-50">
            <div className="flex flex-col justify-center">
              <p className="text-sm uppercase tracking-widest text-gray-500">NEWS PORTAL</p>
              <h1 className="mt-3 text-3xl sm:text-4xl font-semibold leading-tight text-gray-500">
                Upgrade Berita Terbaru dan Terpercaya
              </h1>
              <p className="mt-4 text-gray-600">
                Temukan berita terkini dari berbagai sumber terpercaya—dengan informasi akurat, analisis mendalam, dan liputan komprehensif untuk menjaga Anda selalu terinformasi.
                </p>
              <div className="mt-6">
            <Link to="/berita"
             className="inline-flex items-center rounded-md bg-black px-5 py-3 text-sm font-medium text-white hover:bg-gray-900"
            > Lihat Berita →
            </Link>
              </div>
            </div>
            </div>
            </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-sm text-gray-600">
          © {new Date().getFullYear()} NEWS — All rights reserved.
        </div>
      </footer>
    </div>
  );
}