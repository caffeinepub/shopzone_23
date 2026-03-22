import { Button } from "@/components/ui/button";
import { type Order, getOrders } from "@/utils/storage";
import { Link } from "@tanstack/react-router";
import { ChevronDown, ChevronUp, Package } from "lucide-react";
import { useState } from "react";

export function Orders() {
  const orders = getOrders();
  const [expanded, setExpanded] = useState<string | null>(
    orders[0]?.id ?? null,
  );

  if (orders.length === 0) {
    return (
      <main
        className="max-w-7xl mx-auto px-4 py-20 text-center"
        data-ocid="orders.empty_state"
      >
        <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold text-foreground mb-2">
          No orders yet
        </h2>
        <p className="text-muted-foreground mb-6">
          Your order history will appear here.
        </p>
        <Link to="/products" search={{ category: "", search: "" }}>
          <Button
            className="bg-primary text-primary-foreground"
            data-ocid="orders.primary_button"
          >
            Start Shopping
          </Button>
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">My Orders</h1>
      <div className="space-y-4" data-ocid="orders.list">
        {orders.map((order: Order, i: number) => (
          <div
            key={order.id}
            className="bg-card rounded-xl shadow-card overflow-hidden"
            data-ocid={`orders.item.${i + 1}`}
          >
            <button
              type="button"
              onClick={() =>
                setExpanded(expanded === order.id ? null : order.id)
              }
              className="w-full flex items-center justify-between p-5 hover:bg-muted/50 transition-colors"
              data-ocid={`orders.toggle.${i + 1}`}
            >
              <div className="flex items-start gap-4 text-left">
                <Package className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">
                    Order #{order.id}
                  </p>
                  <p className="text-sm text-muted-foreground">{order.date}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.items.length} item
                    {order.items.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-bold text-lg">
                    ₹{order.total.toLocaleString("en-IN")}
                  </p>
                  <span
                    className="inline-block text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: "oklch(0.92 0.05 145)",
                      color: "oklch(0.4 0.14 145)",
                    }}
                  >
                    Delivered
                  </span>
                </div>
                {expanded === order.id ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </div>
            </button>

            {expanded === order.id && (
              <div className="px-5 pb-5 border-t border-border">
                <div className="mt-4 space-y-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-3 items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Qty: {item.quantity} × ₹
                          {item.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                      <p className="font-semibold">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>
                {order.address && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm font-medium mb-1">Delivered to:</p>
                    <p className="text-sm text-muted-foreground">
                      {order.address.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {order.address.address}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {order.address.phone}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
