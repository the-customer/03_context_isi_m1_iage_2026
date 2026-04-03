import { products } from "../data/products";
import ProductCard from "./ProductCart";

export default function ProductList() {
  return (
    <section>
      <div className="mb-6">
        <h2 className="text-3xl font-black text-white">Nos produits</h2>
        <p className="mt-2 text-slate-400">
          Chaque carte peut ajouter un article dans le panier global.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}