import ProductCard from "./ProductCard";
import bakery from "../../../json/bakery.json";

export default function Products() {
  return (
    <section className="max-w-360 mx-auto p-5">
      <div className="flex items-center justify-between gap-5 mb-10">
        <h2 className="font-bold text-xl">Our Best Selling Products</h2>
        <div className="flex gap-5 items-center">
          <button className="text-white bg-main rounded-full px-5 py-2">
            Bakery
          </button>
          <button className="text-white bg-main rounded-full px-5 py-2">
            baverage
          </button>
          <button className="text-white bg-main rounded-full px-5 py-2">
            Fruits & Vegitables
          </button>
          <button className="text-white bg-main rounded-full px-5 py-2">
            Meats & Seafood
          </button>
        </div>
      </div>
      <div className="grid sm:md:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 max-w-360 mx-auto gap-5 ">
        {bakery.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </section>
  );
}
