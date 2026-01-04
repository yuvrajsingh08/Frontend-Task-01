import React from 'react'

const ProductGrid = ({ products, onEdit }) => {
   if (!products.length) {
    return (
      <p className="text-center text-slate-500 py-10">
        No products found
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map(p => (
        <div
          key={p.id}
          className="border border-slate-200 rounded-xl p-5 shadow-sm
                     hover:shadow-md transition bg-white flex flex-col justify-between"
        >
          <div>
            <h2 className="text-lg font-semibold text-slate-800 mb-1">
              {p.name}
            </h2>

            <p className="text-xl font-bold text-blue-600 mb-2">
              ₹{p.price}
            </p>

            <span className="inline-block text-xs font-medium px-2 py-1 rounded-full
                             bg-slate-100 text-slate-700 mb-3">
              {p.category}
            </span>

            <p className="text-sm text-slate-600">
              Stock:{" "}
              <span className="font-medium text-slate-800">
                {p.stock || 0}
              </span>
            </p>
          </div>

          <button
            onClick={() => onEdit(p)}
            className="mt-4 w-full px-4 py-2 text-sm font-medium
                       bg-blue-600 text-white rounded-md
                       hover:bg-blue-500 transition"
          >
            Edit Product
          </button>
        </div>
      ))}
    </div>
  )
}

export default ProductGrid