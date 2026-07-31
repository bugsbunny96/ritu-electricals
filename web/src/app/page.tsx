import Link from "next/link";
import { Zap, ShieldCheck, Truck, Headphones, ChevronRight } from "lucide-react";

const categories = [
  { name: "Wires & Cables",     slug: "wires-cables",    emoji: "🔌", count: 120 },
  { name: "Switches & Sockets", slug: "switches-sockets", emoji: "🔲", count: 85  },
  { name: "MCB & Distribution", slug: "mcb-distribution", emoji: "⚡", count: 60  },
  { name: "LED Lights",         slug: "led-lights",       emoji: "💡", count: 200 },
  { name: "Fans",               slug: "fans",             emoji: "🌀", count: 45  },
  { name: "Conduit & Fittings", slug: "conduit-fittings", emoji: "🔧", count: 90  },
];

const featuredBrands = ["Havells", "Legrand", "Finolex", "Polycab", "Anchor", "Syska"];

const features = [
  { icon: ShieldCheck, title: "100% Genuine Products", desc: "Sourced directly from authorised distributors."   },
  { icon: Truck,       title: "Fast Delivery",         desc: "Same-day in Rupnagar. 2–4 days across Punjab."   },
  { icon: Zap,         title: "GST Bill Provided",     desc: "Valid GST invoices for all purchases since 2021." },
  { icon: Headphones,  title: "Expert Support",        desc: "Call +91 79493 66001 for product guidance."       },
];

export default function HomePage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center text-center gap-6">
          <span className="bg-white/20 text-sm font-medium px-4 py-1 rounded-full">
            Rupnagar&apos;s Trusted Electrical Store since 2001
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
            Quality Electricals,{" "}
            <span className="text-yellow-300">Delivered to Your Door</span>
          </h1>
          <p className="text-lg text-orange-100 max-w-xl">
            Wires, switches, MCBs, fans, LED lights and more — genuine brands,
            best prices, GST invoicing.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/products" className="bg-white text-orange-600 font-semibold px-8 py-3 rounded-lg hover:bg-orange-50 transition-colors">
              Shop Now
            </Link>
            <a href="https://wa.me/917949366001" target="_blank" rel="noopener noreferrer"
              className="border-2 border-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-3">
              <div className="bg-orange-100 text-orange-600 p-2 rounded-lg shrink-0">
                <f.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-sm text-gray-900">{f.title}</p>
                <p className="text-xs text-gray-500 hidden md:block">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
            <p className="text-gray-500 text-sm mt-1">Find what you need quickly</p>
          </div>
          <Link href="/products" className="flex items-center gap-1 text-orange-600 font-medium text-sm hover:text-orange-700">
            All categories <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/products?category=${cat.slug}`}
              className="group bg-white border border-gray-200 rounded-xl p-5 flex flex-col items-center gap-3 text-center hover:border-orange-400 hover:shadow-md transition-all">
              <span className="text-4xl">{cat.emoji}</span>
              <span className="text-sm font-semibold text-gray-800 group-hover:text-orange-600 leading-tight">{cat.name}</span>
              <span className="text-xs text-gray-400">{cat.count}+ products</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products skeleton – replaced with real data in Phase 1 */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-gray-500 text-sm mt-1">Top picks for you</p>
            </div>
            <Link href="/products?featured=true" className="flex items-center gap-1 text-orange-600 font-medium text-sm hover:text-orange-700">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-pulse">
                <div className="bg-gray-100 aspect-square" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-gray-100 rounded w-3/4" />
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                  <div className="h-4 bg-gray-100 rounded w-1/3 mt-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Brands We Carry</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {featuredBrands.map((brand) => (
            <Link key={brand} href={`/products?brand=${brand.toLowerCase()}`}
              className="px-6 py-3 border border-gray-200 rounded-lg text-gray-600 font-semibold hover:border-orange-400 hover:text-orange-600 transition-colors">
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold">Need help choosing?</h2>
            <p className="text-gray-400 mt-2">Our experts are available Mon–Sat, 9am–7pm.</p>
          </div>
          <div className="flex gap-4 shrink-0">
            <a href="tel:+917949366001" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              📞 Call Us
            </a>
            <a href="https://wa.me/917949366001" target="_blank" rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              💬 WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
