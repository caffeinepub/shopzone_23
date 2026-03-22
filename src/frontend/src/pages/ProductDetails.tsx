import { StarRating } from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/AppContext";
import { products } from "@/data/products";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function ProductDetails() {
  const { id } = useParams({ from: "/layout/products/$id" });
  const navigate = useNavigate();
  const { addToCart } = useAppContext();
  const [qty, setQty] = useState(1);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-4xl mb-4">😕</p>
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Button
          onClick={() =>
            navigate({ to: "/products", search: { category: "", search: "" } })
          }
          data-ocid="product_details.button"
        >
          Browse Products
        </Button>
      </main>
    );
  }

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      qty,
    );
    toast.success(`${qty}x ${product.name.slice(0, 25)}... added to cart`);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <main className="max-w-7xl mx-auto px-4 py-6">
      <button
        type="button"
        onClick={() =>
          navigate({
            to: "/products",
            search: { category: product.category, search: "" },
          })
        }
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        data-ocid="product_details.button"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="bg-card rounded-xl shadow-card overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          <div className="bg-muted aspect-square md:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8 flex flex-col">
            <span
              className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4 w-fit"
              style={{
                backgroundColor: "oklch(0.93 0.04 240)",
                color: "oklch(0.44 0.16 255)",
              }}
            >
              {product.category}
            </span>
            <h1 className="text-2xl font-bold text-foreground mb-3">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.rating} size="md" />
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-muted-foreground">
                ({product.reviews} reviews)
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground mb-4">
              ₹{product.price.toLocaleString("en-IN")}
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {product.description}
            </p>

            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium">Quantity:</span>
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 hover:bg-muted transition-colors"
                  data-ocid="product_details.button"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 font-semibold min-w-[3rem] text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 py-2 hover:bg-muted transition-colors"
                  data-ocid="product_details.button"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={handleAddToCart}
                className="flex-1 bg-primary text-primary-foreground hover:opacity-90 font-semibold"
                data-ocid="product_details.primary_button"
              >
                <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
              </Button>
              <Button
                onClick={() => {
                  handleAddToCart();
                  navigate({ to: "/cart" });
                }}
                variant="outline"
                className="flex-1 font-semibold"
                data-ocid="product_details.secondary_button"
              >
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-foreground mb-4">
            Related Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((p, i) => (
              <Link
                key={p.id}
                to="/products/$id"
                params={{ id: String(p.id) }}
                className="group bg-card rounded-lg shadow-card hover:shadow-card-hover transition-all overflow-hidden"
                data-ocid={`related.item.${i + 1}`}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium line-clamp-2 mb-1">
                    {p.name}
                  </p>
                  <p className="font-bold">
                    ₹{p.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
