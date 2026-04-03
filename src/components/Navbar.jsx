import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems, totalPrice } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            MiniShop
          </h1>
          <p className="text-sm text-slate-400">
            Démo React + useContext + Tailwind
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-cyan-400/20 bg-slate-900/80 px-4 py-3 shadow-lg shadow-cyan-950/30">
          <div className="text-2xl">🛒</div>
          <div>
            <p className="text-sm font-semibold text-white">
              {totalItems()} article(s)
            </p>
            <p className="text-xs text-cyan-300">
              {totalPrice().toLocaleString()} FCFA
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}