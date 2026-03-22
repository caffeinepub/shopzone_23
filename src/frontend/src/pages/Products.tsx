import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@/data/products";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo } from "react";

const CATEGORIES = [
  { label: "All", value: "" },
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
  { label: "Electronics", value: "electronics" },
];

export function Products() {
  const { category, search } = useSearch({ from: "/layout/products" });
  const navigate = useNavigate();

  const filtered = useMemo(() => {
    let result = products;
    if (category) result = result.filter((p) => p.category === category);
    if (search)
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()),
      );
    return result;
  }, [category, search]);

  const setSearch = (val: string) =>
    navigate({
      to: "/products",
      search: { category: category || "", search: val },
    });
  const setCategory = (val: string) =>
    navigate({
      to: "/products",
      search: { category: val, search: search || "" },
    });

  return (
    <main className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={search || ""}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="pl-10 bg-card"
            data-ocid="products.search_input"
          />
        </div>

        <div
          className="flex items-center gap-2 flex-wrap"
          data-ocid="products.tab"
        >
          <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.value || "all"}
              onClick={() => setCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${category === cat.value ? "text-white shadow-sm" : "bg-card text-foreground hover:bg-muted"}`}
              style={
                category === cat.value
                  ? { backgroundColor: "oklch(0.44 0.16 255)" }
                  : {}
              }
              data-ocid={`products.${cat.value || "all"}.tab`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
        {category ? ` in ${category}` : ""}
        {search ? ` for "${search}"` : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="text-center py-20" data-ocid="products.empty_state">
          <p className="text-4xl mb-4">🔍</p>
          <h3 className="text-xl font-bold text-foreground mb-2">
            No products found
          </h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your search or filter.
          </p>
          <Link to="/products" search={{ category: "", search: "" }}>
            <Button data-ocid="products.button">Clear Filters</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
