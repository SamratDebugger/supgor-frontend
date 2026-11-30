import { FaPlus, FaRegEye, FaRegHeart, FaStar } from "react-icons/fa";
export default function ProductCard({ product }) {
  return (
    <div className="card bg-base-100  shadow-sm group">
      <figure className="relative">
        {product.discount && (
          <div className="badge badge-error badge-sm absolute top-3 left-3 text-white rounded-r-full rounded-l-lg">
            {product.discount}
          </div>
        )}
        <div className="absolute top-5 right-5 group-hover:flex flex-col  hidden">
          <button className="btn btn-ghost btn-circle">
            <FaRegHeart />
          </button>
          <button className="btn btn-ghost btn-circle">
            <FaRegEye />
          </button>
        </div>
        <button className="btn btn-ghost btn-circle absolute bottom-5 right-5">
          <FaPlus />
        </button>
        <img src={product.image} alt={product.title} />
      </figure>
      <div className="card-body">
        <div className="flex gap-2 items-center">
          <span className="text-yellow-300">
            <FaStar />
          </span>
          <span>(4.00/3)</span>
        </div>
        <h2 className="card-title line-clamp-2">{product.name}</h2>
        <div className="flex gap-3 items-center font-barlow">
          {product.quantityLeft ? (
            <>
              {" "}
              <span className="text-success font-bold text-xl">
                {" "}
                ${product.currentPrice}
              </span>
              <span className="text-gray-500 line-through">
                {" "}
                ${product.originalPrice}
              </span>
            </>
          ) : (
            <button disabled className="btn btn-error w-full rounded-full ">
              Out Of Stock
            </button>
          )}
        </div>
        {product.quantityLeft && (
          <>
            <div className="divider"></div>
            <div className="flex gap-5 justify-between items-center">
              <span>Quantity Left</span>
              <span>{product.quantityLeft}</span>
            </div>
            <progress
              className="progress progress-warning w-56"
              value={product.quantityLeft}
              max="100"
            ></progress>
          </>
        )}
      </div>
    </div>
  );
}
