
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Edit, Trash2, Plus } from "lucide-react";
import api from "../../../Service/api";

function ProductList() {
  const navigate = useNavigate();

  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortPrice, setSortPrice] = useState("");


  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/product");
      setProduct((res.data || []).reverse())
     }catch(err){
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`/product/${id}`);
      toast.success("Product deleted");
      fetchProducts();
    } catch {
      toast.error("Delete failed");
    }
  };

  const filteredProducts = product.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  )
  .filter((p) =>
    category === "all" ? true : p.category === category
  )
  .sort((a, b) => {
    if (!sortPrice) return 0;
    return sortPrice === "low"
      ? a.new_price - b.new_price
      : b.new_price - a.new_price;
  });

  if (loading) {
    return <div className="text-center py-10">Loading products...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Product Management</h1>

        <button
          onClick={() => navigate("/admin/products/new")}
          className="flex items-center justify-center gap-2 bg-pink-500 text-white px-5 py-2 rounded-md hover:bg-pink-600 transition"
        >
          <Plus size={18} /> Add Product
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/3 px-4 py-2 border rounded-md focus:ring-2 focus:ring-pink-400 outline-none"
      />
<div className="flex flex-col md:flex-row gap-4 md:items-center">
  {/* Category Filter */}
  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    className="w-full md:w-52 px-4 py-2 border rounded-md focus:ring-2 focus:ring-pink-400"
  >
    <option value="all">All Categories</option>
    <option value="Toys">Toys</option>
    <option value="Clothes">Clothes</option>
    <option value="Feeding">Feeding</option>
    <option value="Bath & Care">Bath & Care</option>
    <option value="Diapers">Diapers</option>
  </select>

  {/* Price Sort */}
  <select
    value={sortPrice}
    onChange={(e) => setSortPrice(e.target.value)}
    className="w-full md:w-52 px-4 py-2 border rounded-md focus:ring-2 focus:ring-pink-400"
  >
    <option value="">Sort by Price</option>
    <option value="low">Low → High</option>
    <option value="high">High → Low</option>
  </select>
</div>
      

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden md:block bg-white rounded-xl shadow border overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              {["Image", "Name", "Category", "Price", "Stock", "Status", "Actions"].map(
                (head) => (
                  <th
                    key={head}
                    className="px-5 py-3 text-left text-sm font-semibold text-gray-700"
                  >
                    {head}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((p) => (
              <tr key={p.id} className="border-t hover:bg-gray-50 transition">
                <td className="px-5 py-3">
                  <img src={p.image} alt={p.name} className="h-12 w-12 rounded border object-cover" />
                </td>
                <td className="px-5 py-3 font-medium">{p.name}</td>
                <td className="px-5 py-3 text-gray-600">{p.category}</td>
                <td className="px-5 py-3 text-gray-600">₹{p.new_price}</td>
                <td className="px-5 py-3 text-gray-600">{p.in_stock}</td>
                <td className="px-5 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      p.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {p.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => navigate(`/admin/products/edit/${p.id}`)}
                      className="text-blue-600 hover:text-blue-800"
                      aria-label="Edit product"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="text-red-600 hover:text-red-800"
                      aria-label="Delete product"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= MOBILE CARDS ================= */}
      <div className="md:hidden space-y-4">
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl shadow border p-4 space-y-3 transition hover:shadow-md"
          >
            <div className="flex items-center gap-4">
              <img
                src={p.image}
                alt={p.name}
                className="h-16 w-16 rounded border object-cover"
              />
              <div>
                <h3 className="font-semibold text-gray-800">{p.name}</h3>
                <p className="text-sm text-gray-500">{p.category}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <p><span className="font-medium">Price:</span> ₹{p.new_price}</p>
              <p><span className="font-medium">Stock:</span> {p.in_stock}</p>
              <span
                className={`col-span-2 inline-block w-fit px-3 py-1 rounded-full text-xs font-medium ${
                  p.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {p.isActive ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => navigate(`/admin/products/edit/${p.id}`)}
                className="flex-1 flex items-center justify-center gap-2 border rounded-md py-2 text-blue-600 hover:bg-blue-50"
              >
                <Edit size={16} /> Edit
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="flex-1 flex items-center justify-center gap-2 border rounded-md py-2 text-red-600 hover:bg-red-50"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <p className="text-center text-gray-500 py-6">No products found</p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
