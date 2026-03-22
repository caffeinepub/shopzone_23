import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAppContext } from "@/context/AppContext";
import { saveOrder } from "@/utils/storage";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle, ExternalLink } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Checkout() {
  const { cart, cartTotal, clearCart, currentUser } = useAppContext();
  const navigate = useNavigate();
  const [name, setName] = useState(
    currentUser ? currentUser.email.split("@")[0] : "",
  );
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);

  const total = cartTotal + (cartTotal >= 499 ? 0 : 49);
  const upiDeepLink = `upi://pay?pa=shopzone@upi&pn=ShopZone&am=${total}&cu=INR`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiDeepLink)}`;

  if (cart.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <Button
          onClick={() =>
            navigate({ to: "/products", search: { category: "", search: "" } })
          }
          data-ocid="checkout.button"
        >
          Shop Now
        </Button>
      </main>
    );
  }

  if (paid) {
    return (
      <main
        className="max-w-md mx-auto px-4 py-20 text-center"
        data-ocid="checkout.success_state"
      >
        <CheckCircle
          className="w-20 h-20 mx-auto mb-6"
          style={{ color: "oklch(0.6 0.17 145)" }}
        />
        <h2 className="text-3xl font-bold text-foreground mb-3">
          Order Placed!
        </h2>
        <p className="text-muted-foreground mb-6">
          Thank you for shopping with ShopZone. Your order has been confirmed.
        </p>
        <Button
          onClick={() => navigate({ to: "/orders" })}
          className="bg-primary text-primary-foreground w-full mb-3"
          data-ocid="checkout.primary_button"
        >
          View Orders
        </Button>
        <Button
          variant="outline"
          onClick={() => navigate({ to: "/" })}
          className="w-full"
          data-ocid="checkout.secondary_button"
        >
          Continue Shopping
        </Button>
      </main>
    );
  }

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !address || !phone) {
      toast.error("Please fill in all delivery details.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const order = {
        id: `SZ${Date.now()}`,
        items: [...cart],
        total,
        date: new Date().toLocaleString("en-IN"),
        address: { name, address, phone },
      };
      saveOrder(order);
      clearCart();
      setPaid(true);
      setLoading(false);
      toast.success("Order placed successfully! 🎉");
    }, 800);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">Checkout</h1>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-card rounded-xl shadow-card p-6">
            <h2 className="text-lg font-bold mb-4">Delivery Address</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1"
                  data-ocid="checkout.input"
                />
              </div>
              <div>
                <Label htmlFor="address">Delivery Address</Label>
                <Textarea
                  id="address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House No, Street, Area, City, State, PIN"
                  className="mt-1 resize-none"
                  rows={3}
                  data-ocid="checkout.textarea"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1"
                  data-ocid="checkout.input"
                />
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl shadow-card p-6">
            <h2 className="text-lg font-bold mb-4">Pay via UPI</h2>
            <div className="flex flex-col items-center gap-4">
              <div className="border-2 border-border rounded-xl p-3 bg-white">
                <img
                  src={qrUrl}
                  alt="UPI QR Code"
                  className="w-48 h-48"
                  data-ocid="checkout.canvas_target"
                />
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">UPI ID</p>
                <p className="font-bold text-foreground text-lg">
                  shopzone@upi
                </p>
              </div>
              <div
                className="w-full rounded-lg p-4 text-center"
                style={{ backgroundColor: "oklch(0.95 0.04 80)" }}
              >
                <p
                  className="text-sm font-medium"
                  style={{ color: "oklch(0.55 0.14 75)" }}
                >
                  Amount to Pay
                </p>
                <p
                  className="text-3xl font-bold"
                  style={{ color: "oklch(0.44 0.16 255)" }}
                >
                  ₹{total.toLocaleString("en-IN")}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "oklch(0.55 0.14 75)" }}
                >
                  Amount must match ₹{total.toLocaleString("en-IN")}
                </p>
              </div>
              <a href={upiDeepLink} className="w-full">
                <Button
                  variant="outline"
                  className="w-full font-medium"
                  data-ocid="checkout.secondary_button"
                >
                  <ExternalLink className="w-4 h-4 mr-2" /> Open UPI App
                </Button>
              </a>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-card rounded-xl shadow-card p-6 sticky top-24">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-2">
                      {item.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-semibold text-sm">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4 space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery</span>
                <span className="text-green-600">
                  {cartTotal >= 499 ? "FREE" : "₹49"}
                </span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t border-border pt-2">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
            </div>
            <form onSubmit={handlePayment}>
              <Button
                type="submit"
                className="w-full font-semibold text-white"
                style={{ backgroundColor: "oklch(0.6 0.17 145)" }}
                disabled={loading}
                data-ocid="checkout.confirm_button"
              >
                {loading ? "Processing..." : "✓ I Have Paid"}
              </Button>
            </form>
            <p className="text-xs text-muted-foreground text-center mt-3">
              By clicking "I Have Paid", you confirm payment of ₹
              {total.toLocaleString("en-IN")}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
