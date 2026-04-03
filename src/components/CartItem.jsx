import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { increaseQty, decreaseQty, removeFromCart } = useCart();

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{item.emoji}</span>
          <div>
            <h4 className="font-bold text-white">{item.name}</h4>
            <p className="text-sm text-slate-400">{item.category}</p>
          </div>
        </div>

        <button
          onClick={() => removeFromCart(item.id)}
          className="rounded-xl bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-300 transition hover:bg-red-500/25"
        >
          Supprimer
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => decreaseQty(item.id)}
            className="h-9 w-9 rounded-xl bg-slate-800 text-lg font-bold text-white transition hover:bg-slate-700"
          >
            -
          </button>

          <span className="min-w-[40px] text-center font-bold text-white">
            {item.quantity}
          </span>

          <button
            onClick={() => increaseQty(item.id)}
            className="h-9 w-9 rounded-xl bg-cyan-500 text-lg font-bold text-slate-950 transition hover:bg-cyan-400"
          >
            +
          </button>
        </div>

        <p className="font-extrabold text-cyan-300">
          {(item.price * item.quantity).toLocaleString()} FCFA
        </p>
      </div>
    </div>
  );
}