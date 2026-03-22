import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/AppContext";
import { Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";

export function Cart() {
  const { cart, cartTotal, updateQty, removeItem } = useAppContext();
  const navigate = useNavigate();

  const handleRemove = (id: number) => {
    removeItem(id);
    toast.success("Removed from cart");
  };

  if (cart.length === 0) {
    return (
      <main
        className="max-w-7xl mx-auto px-4 py-20 text-center"
        data-ocid="cart.empty_state"
      >
        <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Your cart is empty
        </h2>
        <p className="text-muted-foreground mb-6">
          Looks like you haven't added anything yet.
        </p>
        <Link to="/products" search={{ category: "", search: "" }}>
          <Button
            className="bg-primary text-primary-foreground"
            data-ocid="cart.primary_button"
          >
            Start Shopping
          </Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">
        Shopping Cart ({cart.length} item{cart.length !== 1 ? "s" : ""})
      </h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item, i) => (
            <div
              key={item.id}
              className="bg-card rounded-xl shadow-card p-4 flex gap-4 items-center"
              data-ocid={`cart.item.${i + 1}`}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground text-sm line-clamp-2 mb-1">
                  {item.name}
                </p>
                <p className="font-bold text-lg">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-muted-foreground">
                  Subtotal: ₹
                  {(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  className="text-destructive hover:opacity-70 transition-opacity"
                  data-ocid={`cart.delete_button.${i + 1}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="flex items-center border border-border rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, -1)}
                    className="px-2 py-1 hover:bg-muted transition-colors"
                    data-ocid={`cart.button.${i + 1}`}
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="px-3 py-1 text-sm font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, 1)}
                    className="px-2 py-1 hover:bg-muted transition-colors"
                    data-ocid={`cart.button.${i + 1}`}
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl shadow-card p-6 sticky top-24">
            <h2 className="text-lg font-bold text-foreground mb-4">
              Order Summary
            </h2>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span className="font-medium text-green-600">
                  {cartTotal >= 499 ? "FREE" : "₹49"}
                </span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between">
                <span className="font-bold">Total</span>
                <span className="font-bold text-lg">
                  ₹
                  {(cartTotal + (cartTotal >= 499 ? 0 : 49)).toLocaleString(
                    "en-IN",
                  )}
                </span>
              </div>
            </div>
            {cartTotal < 499 && (
              <p className="text-xs text-muted-foreground mb-4">
                Add ₹{(499 - cartTotal).toLocaleString("en-IN")} more for FREE
                delivery
              </p>
            )}
            <Button
              onClick={() => navigate({ to: "/checkout" })}
              className="w-full bg-primary text-primary-foreground hover:opacity-90 font-semibold"
              data-ocid="cart.primary_button"
            >
              Proceed to Checkout
            </Button>
            <Link to="/products" search={{ category: "", search: "" }}>
              <Button
                variant="ghost"
                className="w-full mt-2 text-sm"
                data-ocid="cart.link"
              >
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
