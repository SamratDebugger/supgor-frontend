import ProductCard from "./ProductCard";
import bakery from "../../../json/bakery.json";
import beverage from "../../../json/beverage.json";
import fruits from "../../../json/fruitsAndVegitables.json";
import meat from "../../../json/meatAndSeafood.json";
import { useState } from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Pagination, Navigation } from "swiper/modules";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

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
      <div className="flex max-md:flex-col md:items-center justify-between gap-5 mb-10">
        <h2 className="font-bold text-xl">Our Best Selling Products</h2>
        <div className="flex gap-5 items-center flex-wrap">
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

      <div className="relative ">
        <button className="custom-prev btn btn-circle absolute top-1/2 left-0 z-50">
          <IoIosArrowBack />
        </button>
        <Swiper
          navigation={{ prevEl: ".custom-prev", nextEl: ".custom-next" }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 50,
            },
          }}
          slidesPerView={1}
          spaceBetween={30}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination, Navigation]}
          className="mySwiper"
        >
          {productCategories
            .filter((cat) => cat.id === selectedCategory)[0]
            .data.map((product) => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
        </Swiper>{" "}
        <button className="custom-next btn btn-circle absolute top-1/2 right-0 z-50">
          <IoIosArrowForward />
        </button>
      </div>
    </section>
  );
}
