import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const banners = [
  {
    id: "men",
    title: "Summer Sale is Live!",
    subtitle: "Up to 70% off on Men's Fashion",
    cta: "Shop Men",
    category: "men",
    bg: "linear-gradient(135deg, oklch(0.44 0.16 255), oklch(0.35 0.14 270))",
  },
  {
    id: "women",
    title: "New Arrivals for Women",
    subtitle: "Festive collection starting ₹599",
    cta: "Explore Now",
    category: "women",
    bg: "linear-gradient(135deg, oklch(0.55 0.15 330), oklch(0.44 0.18 295))",
  },
  {
    id: "electronics",
    title: "Electronics Bonanza",
    subtitle: "Top brands, unbeatable prices",
    cta: "Shop Electronics",
    category: "electronics",
    bg: "linear-gradient(135deg, oklch(0.32 0.1 220), oklch(0.25 0.08 250))",
  },
];

const categories = [
  {
    name: "Men",
    slug: "men",
    emoji: "👔",
    bg: "oklch(0.93 0.04 240)",
    description: "Shirts, Jeans & More",
  },
  {
    name: "Women",
    slug: "women",
    emoji: "👗",
    bg: "oklch(0.95 0.03 350)",
    description: "Ethnic, Western & More",
  },
  {
    name: "Electronics",
    slug: "electronics",
    emoji: "📱",
    bg: "oklch(0.94 0.03 165)",
    description: "Gadgets & Accessories",
  },
];

export function Home() {
  const [bannerIndex, setBannerIndex] = useState(0);
  const navigate = useNavigate();
  const featured = products.slice(0, 8);

  useEffect(() => {
    const interval = setInterval(
      () => setBannerIndex((i) => (i + 1) % banners.length),
      4000,
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen">
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 pt-6 pb-4">
        <div
          className="relative rounded-2xl overflow-hidden h-64 md:h-80 flex items-center"
          style={{ background: banners[bannerIndex].bg }}
        >
          <div
            className="px-10 md:px-16 text-white z-10 animate-fade-in"
            key={banners[bannerIndex].id}
          >
            <p className="text-sm font-medium opacity-80 mb-2 uppercase tracking-wider">
              Limited Time Offer
            </p>
            <h1 className="text-3xl md:text-5xl font-bold mb-3">
              {banners[bannerIndex].title}
            </h1>
            <p className="text-base md:text-xl opacity-90 mb-6">
              {banners[bannerIndex].subtitle}
            </p>
            <Button
              type="button"
              className="bg-white font-semibold hover:bg-white/90 text-sm px-6"
              style={{ color: "oklch(0.44 0.16 255)" }}
              onClick={() =>
                navigate({
                  to: "/products",
                  search: {
                    category: banners[bannerIndex].category,
                    search: "",
                  },
                })
              }
              data-ocid="hero.primary_button"
            >
              {banners[bannerIndex].cta} <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() =>
              setBannerIndex((i) => (i - 1 + banners.length) % banners.length)
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-all"
            data-ocid="hero.pagination_prev"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setBannerIndex((i) => (i + 1) % banners.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-all"
            data-ocid="hero.pagination_next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {banners.map((b, i) => (
              <button
                type="button"
                key={b.id}
                onClick={() => setBannerIndex(i)}
                className={`h-2 rounded-full transition-all ${i === bannerIndex ? "bg-white w-6" : "bg-white/50 w-2"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <h2 className="text-xl font-bold text-foreground mb-4">
          Shop by Category
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.slug}
              onClick={() =>
                navigate({
                  to: "/products",
                  search: { category: cat.slug, search: "" },
                })
              }
              className="group rounded-xl p-6 flex flex-col items-center gap-3 transition-all hover:shadow-card-hover hover:-translate-y-1 duration-300 cursor-pointer"
              style={{ backgroundColor: cat.bg }}
              data-ocid={`category.${cat.slug}.button`}
            >
              <span className="text-4xl md:text-5xl">{cat.emoji}</span>
              <div className="text-center">
                <p className="font-bold text-foreground">{cat.name}</p>
                <p className="text-xs text-muted-foreground hidden md:block">
                  {cat.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">
            Featured Products
          </h2>
          <Link to="/products" search={{ category: "", search: "" }}>
            <Button
              variant="ghost"
              className="text-primary font-semibold text-sm"
              data-ocid="featured.link"
            >
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div
          className="rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.93 0.04 240), oklch(0.90 0.05 220))",
          }}
        >
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Free Delivery on Orders Above ₹499
            </h3>
            <p className="text-muted-foreground">
              Shop now and get your products delivered at your doorstep
            </p>
          </div>
          <Link to="/products" search={{ category: "", search: "" }}>
            <Button
              className="bg-primary text-primary-foreground hover:opacity-90 px-8"
              data-ocid="promo.primary_button"
            >
              Shop Now
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
