import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import { AppProvider } from "@/context/AppContext";
import { Cart } from "@/pages/Cart";
import { Checkout } from "@/pages/Checkout";
import { Home } from "@/pages/Home";
import { Login } from "@/pages/Login";
import { Orders } from "@/pages/Orders";
import { ProductDetails } from "@/pages/ProductDetails";
import { Products } from "@/pages/Products";
import { Register } from "@/pages/Register";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <AppProvider>
      <Toaster position="top-right" richColors />
      <Outlet />
    </AppProvider>
  ),
});

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: Layout,
});

const homeRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  component: Home,
});

const loginRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/login",
  component: Login,
});

const registerRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/register",
  component: Register,
});

const productsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/products",
  validateSearch: (search: Record<string, unknown>) => ({
    category: (search.category as string) || "",
    search: (search.search as string) || "",
  }),
  component: Products,
});

const productDetailsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/products/$id",
  component: ProductDetails,
});

const cartRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/cart",
  component: Cart,
});

const checkoutRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/checkout",
  component: Checkout,
});

const ordersRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/orders",
  component: Orders,
});

const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    homeRoute,
    loginRoute,
    registerRoute,
    productsRoute,
    productDetailsRoute,
    cartRoute,
    checkoutRoute,
    ordersRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
