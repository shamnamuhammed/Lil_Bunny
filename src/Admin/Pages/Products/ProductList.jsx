// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import { Edit, Trash2, Plus } from "lucide-react";
// import api from "../../../Service/api";

// function ProductList() {
//   const navigate = useNavigate();

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");

//   // ---------------- Fetch Products ----------------
//   const fetchProducts = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/product");
//       setProducts(res.data || []);
//     } catch (error) {
//       toast.error("Failed to load products");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // ---------------- Delete Product ----------------
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;

//     try {
//       await api.delete(`/product/${id}`);
//       toast.success("Product deleted successfully");
//       fetchProducts();
//     } catch (error) {
//       toast.error("Failed to delete product");
//     }
//   };

//   // ---------------- Search Filter ----------------
//   const filteredProducts = products.filter((p) =>
//     p.name?.toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading) {
//     return <div className="text-center py-10">Loading products...</div>;
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//         <h1 className="text-2xl font-bold text-gray-800">Product Management</h1>

//         <button
//           onClick={() => navigate("/admin/products/new")}
//           className="flex items-center gap-2 bg-pink-500 text-white px-5 py-2 rounded-md hover:bg-pink-600"
//         >
//           <Plus size={18} /> Add Product
//         </button>
//       </div>

//       {/* Search */}
//       <input
//         type="text"
//         placeholder="Search products..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="w-full md:w-1/3 px-4 py-2 border rounded-md focus:ring-2 focus:ring-pink-400 outline-none"
//       />

//       {/* Product Table */}
//       <div className="bg-white rounded-xl shadow border border-gray-100 overflow-x-auto">
//         <table className="min-w-full">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-5 py-3 text-left text-sm font-semibold text-gray-700">Image</th>
//               <th className="px-5 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
//               <th className="px-5 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
//               <th className="px-5 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
//               <th className="px-5 py-3 text-left text-sm font-semibold text-gray-700">Stock</th>
//               <th className="px-5 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
//               <th className="px-5 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredProducts.map((product) => (
//               <tr key={product.id} className="border-t hover:bg-gray-50 transition">
//                 <td className="px-5 py-3">
//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     className="h-12 w-12 rounded object-cover border"
//                   />
//                 </td>

//                 <td className="px-5 py-3 text-sm font-medium text-gray-800">
//                   {product.name}
//                 </td>

//                 <td className="px-5 py-3 text-sm text-gray-600">
//                   {product.category}
//                 </td>

//                 <td className="px-5 py-3 text-sm text-gray-600">
//                   ₹{product.price}
//                 </td>

//                 <td className="px-5 py-3 text-sm text-gray-600">
//                   {product.stock}
//                 </td>

//                 <td className="px-5 py-3">
//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-medium ${
//                       product.isActive
//                         ? "bg-green-100 text-green-700"
//                         : "bg-red-100 text-red-700"
//                     }`}
//                   >
//                     {product.isActive ? "Active" : "Inactive"}
//                   </span>
//                 </td>

//                 <td className="px-5 py-3">
//                   <div className="flex items-center justify-center gap-3">
//                     <button
//                       onClick={() => navigate(`/admin/products/edit/${product.id}`)}
//                       className="text-blue-600 hover:text-blue-800"
//                     >
//                       <Edit size={18} />
//                     </button>

//                     <button
//                       onClick={() => handleDelete(product.id)}
//                       className="text-red-600 hover:text-red-800"
//                     >
//                       <Trash2 size={18} />
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {filteredProducts.length === 0 && (
//           <div className="text-center py-8 text-gray-500">No products found</div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ProductList;
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../../Service/api";

import ErrorBox from "../../Components/ErrorBox";
import LoadingSkeleton from "../../Components/LoadingSkeleton";
import EmptyState from "../../Components/EmptyState";
import PageHeader from "../../Components/PageHeader";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/product");
      setProducts(res.data);
      setError(null);
    } catch {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <LoadingSkeleton rows={6} />;

  if (error)
    return <ErrorBox message={error} onRetry={fetchProducts} />;

  return (
    <div className="space-y-6">
      <PageHeader title="Product Management" />

      {products.length === 0 ? (
        <EmptyState message="No products found" />
      ) : (
        <div className="bg-white p-6 rounded-xl shadow">
          {/* table here */}
        </div>
      )}
    </div>
  );
};

export default ProductList;
