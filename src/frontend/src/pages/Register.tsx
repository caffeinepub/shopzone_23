import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppContext } from "@/context/AppContext";
import { Link, useNavigate } from "@tanstack/react-router";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Register() {
  const { register } = useAppContext();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const success = register(email, password);
      if (success) {
        toast.success("Account created! Please login.");
        navigate({ to: "/login" });
      } else {
        setError("An account with this email already exists.");
      }
      setLoading(false);
    }, 400);
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-1">
            <span className="text-3xl font-bold text-foreground">Shop</span>
            <span
              className="text-3xl font-bold"
              style={{ color: "oklch(0.75 0.17 75)" }}
            >
              Zone
            </span>
            <ShoppingCart
              className="w-6 h-6"
              style={{ color: "oklch(0.75 0.17 75)" }}
            />
          </Link>
          <p className="text-muted-foreground mt-2 text-sm">
            Create your ShopZone account
          </p>
        </div>

        <div className="bg-card rounded-xl shadow-card p-8">
          <h1 className="text-2xl font-bold text-foreground mb-6">
            Create Account
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="mt-1"
                data-ocid="register.input"
              />
            </div>
            <div>
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                required
                className="mt-1"
                data-ocid="register.input"
              />
            </div>
            <div>
              <Label htmlFor="confirm" className="text-sm font-medium">
                Confirm Password
              </Label>
              <Input
                id="confirm"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                required
                className="mt-1"
                data-ocid="register.input"
              />
            </div>
            {error && (
              <p
                className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-md"
                data-ocid="register.error_state"
              >
                {error}
              </p>
            )}
            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:opacity-90 font-semibold"
              disabled={loading}
              data-ocid="register.submit_button"
            >
              {loading ? "Creating account..." : "Create Account"}
            </Button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold hover:underline"
              style={{ color: "oklch(0.44 0.16 255)" }}
              data-ocid="register.link"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
