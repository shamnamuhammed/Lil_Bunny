import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../../Service/api";

const initialState = {
  name: "",
  new_price: "",
  discount: 0,
  stock: "",
  category: "",
  ageGroup: "",
  image: "",
  description: "",
  isActive: true,
};

function ProductForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [product, setProduct] = useState(initialState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/product/${id}`);
      setProduct(res.data);
    } catch {
      toast.error("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({ ...product, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.name || !product.new_price || !product.category) {
      toast.warning("Please fill required fields");
      return;
    }

    try {
      setLoading(true);
      if (isEdit) {
        await api.put(`/product/${id}`, product);
        toast.success("Product updated successfully");
      } else {
        await api.post("/product", {
          ...product,
          createdAt: new Date().toISOString(),
        });
        toast.success("Product added successfully");
      }
      navigate("/admin/products");
    } catch {
      toast.error("Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white p-4 sm:p-6 md:p-8
    ">
      <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">
        {isEdit ? "Edit Product" : "Add New Product"}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 "
      >
        {/* Product Name */}
        <div>
          <label className="label">Product Name *</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            className="input border border-gray-300
"
            placeholder="Baby Soft Toy"
          />
        </div>

        {/* Category */}
        <div>
          <label className="label">Category *</label>
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            className="input border border-gray-300"
          >
            <option value="All">Select Category</option>
            <option value="Toys">Toys</option>
            <option value="Carrier">Carrier</option>
            <option value="Clothes">Clothes</option>
            <option value="Feeding">Feeding</option>
            <option value="Bath & Care">Bath & Care</option>
            <option value="Diapers">Diapers</option>
          </select>
        </div>

        {/* Age Group */}
        <div>
          <label className="label">Age Group</label>
          <select
            name="ageGroup"
            value={product.ageGroup}
            onChange={handleChange}
            className="input border border-gray-300"
          >
            <option value="">Select Age</option>
            <option value="0-6 months">0-6 months</option>
            <option value="6-12 months">6-12 months</option>
            <option value="1-3 years">1-3 years</option>
            <option value="3+ years">3+ years</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="label">Price (₹) *</label>
          <input
            type="number"
            name="new_price"
            value={product.new_price}
            onChange={handleChange}
            className="input border border-gray-300"
          />
        </div>

        {/* Discount */}
        <div>
          <label className="label">Discount (%)</label>
          <input
            type="number"
            name="discount"
            value={product.discount}
            onChange={handleChange}
            className="input border border-gray-300"
          />
        </div>

        {/* Stock */}
        <div>
          <label className="label">Stock *</label>
          <input
            type="number"
            name="in_stock"
            value={product.in_stock}
            onChange={handleChange}
            className="input border border-gray-300"
          />
        </div>

        {/* Image */}
        <div className="md:col-span-2">
          <label className="label">Image URL</label>
          <input
            type="text"
            name="image"
            value={product.image}
            onChange={handleChange}
            className="input border border-gray-300"
          />

          {product.image && (
            <div className="flex justify-center sm:justify-start">
              <img
                src={product.image}
                alt="Preview"
                className="mt-4 h-28 sm:h-32 rounded border object-contain"
              />
            </div>
          )}
        </div>

        {/* Description */}
        <div className="md:col-span-2">
          <label className="label">Description</label>
          <textarea
            rows="4"
            name="description"
            value={product.description}
            onChange={handleChange}
            className="input border border-gray-300"
          />
        </div>

        {/* Active */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            name="isActive"
            checked={product.isActive}
            onChange={handleChange}
          />
          <label className="text-sm text-gray-600">
            Product Active
          </label>
        </div>

        {/* Buttons */}
        <div className="md:col-span-2 flex flex-col sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="w-full sm:w-auto px-5 py-2 border rounded-md"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-6 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600 transition"
          >
            {loading ? "Saving..." : isEdit ? "Update Product" : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
