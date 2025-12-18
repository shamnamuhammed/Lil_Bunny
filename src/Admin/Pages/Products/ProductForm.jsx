import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../../Service/api";

const initialState = {
  name: "",
  price: "",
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
  const { id } = useParams(); // for edit
  const isEdit = Boolean(id);

  const [product, setProduct] = useState(initialState);
  const [loading, setLoading] = useState(false);

  // ------------------ Fetch Product (Edit) ------------------
  useEffect(() => {
    if (isEdit) fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/product/${id}`);
      setProduct(res.data);
    } catch (error) {
      toast.error("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Handle Change ------------------
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProduct({
      ...product,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // ------------------ Submit ------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!product.name || !product.price || !product.category) {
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
    } catch (error) {
      toast.error("Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  // ------------------ UI ------------------
  return (
    <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow border">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        {isEdit ? "Edit Product" : "Add New Product"}
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Product Name */}
        <div>
          <label className="label">Product Name *</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            className="input"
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
            className="input"
          >
            <option value="">Select Category</option>
            <option value="Toys">Toys</option>
            <option value="Clothing">Clothing</option>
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
            className="input"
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
            name="price"
            value={product.price}
            onChange={handleChange}
            className="input"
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
            className="input"
          />
        </div>

        {/* Stock */}
        <div>
          <label className="label">Stock *</label>
          <input
            type="number"
            name="stock"
            value={product.stock}
            onChange={handleChange}
            className="input"
          />
        </div>

        {/* Image URL */}
        <div className="md:col-span-2">
          <label className="label">Image URL</label>
          <input
            type="text"
            name="image"
            value={product.image}
            onChange={handleChange}
            className="input"
          />

          {product.image && (
            <img
              src={product.image}
              alt="Preview"
              className="mt-3 h-32 rounded border object-contain"
            />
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
            className="input"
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
        <div className="md:col-span-2 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/products")}
            className="px-5 py-2 border rounded-md"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600"
          >
            {loading ? "Saving..." : isEdit ? "Update Product" : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
