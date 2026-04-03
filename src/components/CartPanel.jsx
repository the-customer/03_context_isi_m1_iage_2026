import { useCart } from "../context/CartContext";
import CartItem from "./CartItem";

export default function CartPanel() {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();

  return (
    <aside className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-slate-950/30 backdrop-blur-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white">Panier</h2>
          <p className="text-sm text-slate-400">
            {totalItems()} article(s) sélectionné(s)
          </p>
        </div>

        <button
          onClick={clearCart}
          className="rounded-2xl bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-400"
        >
          Vider
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-slate-900/50 p-8 text-center">
          <div className="mb-3 text-5xl">🛍️</div>
          <p className="font-semibold text-white">Votre panier est vide</p>
          <p className="mt-2 text-sm text-slate-400">
            Ajoutez des produits pour voir le contenu ici.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          <div className="mt-6 rounded-2xl bg-cyan-500/10 p-4">
            <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
              <span>Nombre total</span>
              <span>{totalItems()}</span>
            </div>

            <div className="flex items-center justify-between text-lg font-black text-white">
              <span>Total</span>
              <span className="text-cyan-300">
                {totalPrice().toLocaleString()} FCFA
              </span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}