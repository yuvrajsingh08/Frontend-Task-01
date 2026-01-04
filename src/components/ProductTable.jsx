import React from 'react'

const ProductTable = ({ products, onEdit }) => {
  if (!products.length) {
    return (
      <p className="text-center text-slate-500 py-10">
        No products found
      </p>
    );
  }

  return (
    <div className="overflow-x-auto border border-slate-200 rounded-lg">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            <th className="px-4 py-3 font-semibold">Name</th>
            <th className="px-4 py-3 font-semibold">Price</th>
            <th className="px-4 py-3 font-semibold">Category</th>
            <th className="px-4 py-3 font-semibold">Stock</th>
            <th className="px-4 py-3 font-semibold text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p, index) => (
            <tr
              key={p.id}
              className={`border-t border-slate-200
                ${index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                hover:bg-slate-100 transition`}
            >
              <td className="px-4 py-3 font-medium text-slate-800">
                {p.name}
              </td>

              <td className="px-4 py-3 font-semibold text-blue-600">
                ₹{p.price}
              </td>

              <td className="px-4 py-3">
                <span className="inline-block px-2 py-1 text-xs rounded-full
                                 bg-slate-200 text-slate-700">
                  {p.category}
                </span>
              </td>

              <td className="px-4 py-3 text-slate-700">
                {p.stock || 0}
              </td>

              <td className="px-4 py-3 text-center">
                <button
                  onClick={() => onEdit(p)}
                  className="px-3 py-1.5 text-sm font-medium
                             text-blue-600 border border-blue-600 rounded-md
                             hover:bg-blue-600 hover:text-white transition"
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProductTable