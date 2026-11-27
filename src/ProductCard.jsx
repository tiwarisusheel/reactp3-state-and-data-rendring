import React from 'react'

const ProductCard = ({product, deleteProduct}) => {
    // console.log("props:", product);
  return (
    <div>
         <div
        key={product.id}
        className="overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
      >
        {/* Image */}
        <div className="flex h-64 items-center justify-center p-6">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Category */}
          <span className="text-sm capitalize text-gray-500">
            {product.category}
          </span>

          {/* Title */}
          <h2 className="mt-2 line-clamp-2 text-lg font-semibold">
            {product.title}
          </h2>

          {/* Description */}
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-500">
            {product.description}
          </p>

          {/* Price and Rating */}
          <div className="mt-5 flex items-center justify-between">
            <h3 className="text-xl font-bold">
              ${product.price}
            </h3>

            <div className="text-sm">
              ⭐ {product.rating.rate}
              <span className="ml-1 text-gray-500">
                ({product.rating.count})
              </span>
            </div>
          </div>

          {/* Button */}
          <button 
          onClick={()=>{deleteProduct(product.id)}}
          className="mt-5 w-full rounded-lg bg-red-600 py-3 text-white transition hover:bg-gray-800">
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard