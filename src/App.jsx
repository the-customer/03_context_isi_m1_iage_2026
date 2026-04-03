import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.18),_transparent_25%)]" />

      <Navbar />

      <main className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1.6fr_0.9fr]">
        <ProductList />
        <CartPanel />
      </main>
    </div>
  );
}