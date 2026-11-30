import ProductCard from "./ProductCard";
import bakery from "../../../json/bakery.json";
import beverage from "../../../json/beverage.json";
import fruits from "../../../json/fruitsAndVegitables.json";
import meat from "../../../json/meatAndSeafood.json";
import { useState } from "react";

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState(1);
  const productCategories = [
    {
      id: 1,
      name: "Bakery",
      data: bakery,
    },
    {
      id: 2,
      name: "Beverage",
      data: beverage,
    },
    {
      id: 3,
      name: "Fruits & Vegitables",
      data: fruits,
    },
    {
      id: 4,
      name: "Meats & Seafood",
      data: meat,
    },
  ];

  return (
    <section className="max-w-360 mx-auto p-5">
      <div className="flex items-center justify-between gap-5 mb-10">
        <h2 className="font-bold text-xl">Our Best Selling Products</h2>
        <div className="flex gap-5 items-center">
          {productCategories.map((cat) => (
            <div key={cat.id} className="indicator">
              {cat.id === selectedCategory && (
                <span className="indicator-item badge badge-success badge-sm">
                  {cat.data.length}
                </span>
              )}
              <button
                onClick={() => setSelectedCategory(cat.id)}
                className={`btn  rounded-full ${cat.id === selectedCategory ? "text-white bg-main" : ""} `}
              >
                {cat.name}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="grid sm:md:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 max-w-360 mx-auto gap-5 ">
        {productCategories
          .filter((cat) => cat.id === selectedCategory)[0]
          .data.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
      </div>
    </section>
  );
}
