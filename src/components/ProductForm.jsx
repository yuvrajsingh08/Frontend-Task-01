import { useState } from "react";

const ProductForm = ({ product, onSave, onClose }) => {
  const [form, setForm] = useState({
    name: product.name || "",
    price: product.price || "",
    category: product.category || "",
    stock: product.stock || "",
    description: product.description || ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name) e.name = "Name required";
    if (!form.price || form.price <= 0) e.price = "Valid price required";
    if (!form.category) e.category = "Category required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    onSave({ ...product, ...form });
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">
          {product.id ? "Edit Product" : "Add Product"}
        </h2>

        {["name", "price", "category", "stock"].map(field => (
          <div key={field} className="mb-3">
            <input
              type={field === "price" || field === "stock" ? "number" : "text"}
              placeholder={field}
              value={form[field]}
              onChange={e =>
                setForm({ ...form, [field]: e.target.value })
              }
              className="border p-2 w-full rounded"
            />
            {errors[field] && (
              <p className="text-red-500 text-sm">{errors[field]}</p>
            )}
          </div>
        ))}

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={e =>
            setForm({ ...form, description: e.target.value })
          }
          className="border p-2 w-full rounded mb-3"
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 border rounded">
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductForm