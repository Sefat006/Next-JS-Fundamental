import React from "react";

const Product = ({product}) => {

    const { id, title, category, price, stock, rating, image, description } = product;

  return (
    <div className="max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="relative h-48 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full bg-blue-600 px-2.5 py-0.5 text-xs font-medium text-white">
          {category}
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>ID: {id}</span>
          <span>Rating: {rating} ★</span>
        </div>

        <h3 className="mt-1.5 text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>

        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
          {description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-800">
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              ${price}
            </p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400">
              In stock: {stock}
            </p>
          </div>

          <button
            type="button"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
