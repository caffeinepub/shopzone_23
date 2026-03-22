import { Button } from "@/components/ui/button";
import { useAppContext } from "@/context/AppContext";
import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Package, Search, ShoppingCart, User } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const { currentUser, logout, cartCount } = useAppContext();
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({
      to: "/products",
      search: { search: search.trim(), category: "" },
    });
  };

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-50 bg-card shadow-navbar">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        <Link
          to="/"
          className="flex items-center gap-1 shrink-0"
          data-ocid="nav.link"
        >
          <span className="text-2xl font-bold text-foreground">Shop</span>
          <span
            className="text-2xl font-bold"
            style={{ color: "oklch(0.75 0.17 75)" }}
          >
            Zone
          </span>
          <ShoppingCart
            className="w-5 h-5 ml-0.5"
            style={{ color: "oklch(0.75 0.17 75)" }}
          />
        </Link>

        <form onSubmit={handleSearch} className="flex-1 flex max-w-2xl">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search for products, brands and more"
            className="flex-1 px-4 py-2 border border-border rounded-l-md text-sm outline-none focus:border-primary text-foreground bg-card"
            data-ocid="nav.search_input"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-r-md text-white text-sm font-medium transition-all hover:opacity-90 active:scale-95"
            style={{ backgroundColor: "oklch(0.44 0.16 255)" }}
            data-ocid="nav.button"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        <div className="flex items-center gap-2 shrink-0">
          {currentUser ? (
            <>
              <span className="hidden md:flex items-center gap-1 text-sm font-medium text-foreground">
                <User className="w-4 h-4" />
                {currentUser.email.split("@")[0]}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="hidden md:flex"
                data-ocid="nav.button"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-sm"
                  data-ocid="nav.link"
                >
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button
                  size="sm"
                  className="text-sm bg-primary text-primary-foreground hover:opacity-90"
                  data-ocid="nav.link"
                >
                  Register
                </Button>
              </Link>
            </>
          )}

          <Link to="/orders" data-ocid="nav.link">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Package className="w-5 h-5" />
            </Button>
          </Link>

          <Link to="/cart" className="relative" data-ocid="nav.link">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
                  style={{ backgroundColor: "oklch(0.75 0.17 75)" }}
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
