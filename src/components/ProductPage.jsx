import { useEffect, useState } from "react";
import useDebounce from "./useDebounce";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";
import ProductGrid from "./ProductGrid";
import Pagination from "./Pagination";
import SAMPLE_PRODUCTS from "../data/products";
import { LayoutGrid, List, Plus, Search } from "lucide-react";

const ITEMS_PER_PAGE = 5;

const ProductPage = () => {
  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("list");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingProduct, setEditingProduct] = useState(null);

  const debouncedSearch = useDebounce(search, 500);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md p-5">
        <h1 className="text-2xl sm:text-3xl font-bold mb-5 text-slate-800">
          Product Management
        </h1>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          {/* Search */}
          <div className="relative w-full sm:w-1/3">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md
                         focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-2 self-end sm:self-auto">
            <button
              onClick={() => setView(view === "list" ? "grid" : "list")}
              className="flex items-center gap-2 px-3 py-2
                         bg-slate-800 text-white rounded-md
                         hover:bg-slate-700 transition"
            >
              {view === "list" ? (
                <>
                  <LayoutGrid size={18} />
                  <span className="hidden sm:inline">Grid</span>
                </>
              ) : (
                <>
                  <List size={18} />
                  <span className="hidden sm:inline">List</span>
                </>
              )}
            </button>

            <button
              onClick={() => setEditingProduct({})}
              className="flex items-center gap-2 px-3 py-2
                         bg-blue-600 text-white rounded-md
                         hover:bg-blue-500 transition"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
        </div>

        {view === "list" ? (
          <ProductTable products={paginatedProducts} onEdit={setEditingProduct} />
        ) : (
          <ProductGrid products={paginatedProducts} onEdit={setEditingProduct} />
        )}

        {totalPages > 1 && (
          <div className="mt-6">
            <Pagination
              current={currentPage}
              total={totalPages}
              onChange={setCurrentPage}
            />
          </div>
        )}
      </div>

      {editingProduct && (
        <ProductForm
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={product => {
            if (product.id) {
              setProducts(prev =>
                prev.map(p => (p.id === product.id ? product : p))
              );
            } else {
              setProducts(prev => [...prev, { ...product, id: Date.now() }]);
            }
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default ProductPage;
