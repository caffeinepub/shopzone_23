import { Link } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="bg-foreground text-card mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-1 mb-4">
              <span className="text-xl font-bold">Shop</span>
              <span
                className="text-xl font-bold"
                style={{ color: "oklch(0.75 0.17 75)" }}
              >
                Zone
              </span>
              <ShoppingCart
                className="w-4 h-4"
                style={{ color: "oklch(0.75 0.17 75)" }}
              />
            </div>
            <p className="text-sm opacity-70">
              India's most trusted online shopping destination.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Shop</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>
                <Link
                  to="/products"
                  search={{ category: "men", search: "" }}
                  className="hover:opacity-100 transition-opacity"
                >
                  Men
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  search={{ category: "women", search: "" }}
                  className="hover:opacity-100 transition-opacity"
                >
                  Women
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  search={{ category: "electronics", search: "" }}
                  className="hover:opacity-100 transition-opacity"
                >
                  Electronics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Account</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>
                <Link
                  to="/login"
                  className="hover:opacity-100 transition-opacity"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="hover:opacity-100 transition-opacity"
                >
                  Register
                </Link>
              </li>
              <li>
                <Link
                  to="/orders"
                  className="hover:opacity-100 transition-opacity"
                >
                  My Orders
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="hover:opacity-100 transition-opacity"
                >
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Help</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>Returns Policy</li>
              <li>Shipping Info</li>
              <li>Support Center</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-sm opacity-60">
          © {year}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:opacity-100"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
