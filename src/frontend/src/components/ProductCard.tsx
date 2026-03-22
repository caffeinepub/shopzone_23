import { StarRating } from "@/components/StarRating";
import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/AppContext";
import type { Product } from "@/data/products";
import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useAppContext();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success(`${product.name.slice(0, 30)}... added to cart`);
  };

  return (
    <Link
      to="/products/$id"
      params={{ id: String(product.id) }}
      className="group bg-card rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden flex flex-col"
      data-ocid={`product.item.${index + 1}`}
    >
      <div className="overflow-hidden bg-muted aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-sm text-foreground line-clamp-2 mb-1 flex-1">
          {product.name}
        </h3>
        <StarRating
          rating={product.rating}
          reviews={product.reviews}
          size="sm"
        />
        <p className="text-lg font-bold text-foreground mt-2 mb-3">
          ₹{product.price.toLocaleString("en-IN")}
        </p>
        <Button
          onClick={handleAddToCart}
          className="w-full bg-primary text-primary-foreground hover:opacity-90 text-sm"
          data-ocid={`product.button.${index + 1}`}
        >
          <ShoppingCart className="w-4 h-4 mr-1" /> Add to Cart
        </Button>
      </div>
    </Link>
  );
}
