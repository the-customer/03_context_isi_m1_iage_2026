import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="group rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-slate-950/30 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/10">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-5xl">{product.emoji}</span>
        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
          {product.category}
        </span>
      </div>

      <h3 className="mb-2 text-lg font-bold text-white">{product.name}</h3>
      <p className="mb-5 text-2xl font-black text-cyan-300">
        {product.price.toLocaleString()} FCFA
      </p>

      <button
        onClick={() => addToCart(product)}
        className="w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-400 active:scale-[0.98]"
      >
        Ajouter au panier
      </button>
    </div>
  );
}