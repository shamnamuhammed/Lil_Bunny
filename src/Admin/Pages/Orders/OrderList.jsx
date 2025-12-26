// import React, { useEffect, useState } from "react";
// import api from "../../../Service/api";
// import { Filter, Search, Calendar, User, Package, CreditCard, Loader2, ChevronDown } from "lucide-react";

// function OrderList() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filteredOrders, setFilteredOrders] = useState([]);
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [searchQuery, setSearchQuery] = useState("");

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   useEffect(() => {
//     applyFilters();
//   }, [statusFilter, searchQuery, orders]);

//   const fetchOrders = async () => {
//     try {
//       const { data: users } = await api.get("/user");
//       const allOrders = users.flatMap(user =>
//         (user.orders || []).map(order => ({
//           ...order,
//           userId: user.id,
//           userName: user.name,
//           userEmail: user.email,
//         }))
//       );
//       setOrders(allOrders);
//     } catch (error) {
//       console.error("Failed to load orders", error);
//     } finally {
//       setLoading(false);
//     }
//   };



//   const applyFilters = () => {
//     let result = orders;

//     if (statusFilter !== "all") {
//       result = result.filter(order => order.status === statusFilter);
//     }

//     if (searchQuery.trim() !== "") {
//       const query = searchQuery.toLowerCase();
//       result = result.filter(order =>
//         order.id.toString().includes(query) ||
//         order.userName.toLowerCase().includes(query) ||
//         order.userEmail.toLowerCase().includes(query)
//       );
//     }

//     setFilteredOrders(result);
//   };

//   const updateOrderStatus = async (orderId, userId, newStatus) => {
//     try {
//       const { data: user } = await api.get(`/user/${userId}`);
//       const updatedOrders = user.orders.map(order =>
//         order.id === orderId ? { ...order, status: newStatus } : order
//       );

//       await api.patch(`/user/${userId}`, { orders: updatedOrders });

//       setOrders(prev =>
//         prev.map(order =>
//           order.id === orderId ? { ...order, status: newStatus } : order
//         )
//       );
//     } catch (error) {
//       console.error("Failed to update order status", error);
//     }
//   };




//   if (loading) {
//     return (

//       // <div className="max-w-7xl mx-auto space-y-6">
//       //   <div className="animate-pulse">
//       //     <div className="h-10 bg-stone-200 rounded-2xl w-64 mb-4"></div>
//       //     <div className="h-4 bg-stone-200 rounded w-96"></div>
//       //   </div>
//       //   <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-stone-200/50 p-6">
//           <div className="flex justify-center items-center h-64">
//             <Loader2 className="h-8 w-8 text-rose-400 animate-spin" />
//             <span className="ml-3 text-stone-600">Loading orders...</span>
//           </div>
//       //   </div>
//       // </div>

//     );
//   }

//   return (

//     <div className="min-h-screen  bg-stone-50 p-6">
//       <div className="w-full max-w-none px-6 lg:px-10 space-y-6">


//         {/* Header */}
//         <div className="space-y-3">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-stone-900 tracking-tight">
//                 Orders
//               </h1>
//               <p className="text-sm md:text-base text-stone-500 mt-1">
//                 Manage and track customer orders
//               </p>
//             </div>
//           </div>

//           {/* Filters Bar */}
//           <div className="flex flex-col lg:flex-row gap-4 lg:gap-4 items-stretch w-full">


//             <div className="relative flex-1">
//               <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-stone-400" />
//               <input
//                 type="text"
//                 placeholder="Search orders, customers, or email..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-11 pr-4 py-3 bg-white/80 backdrop-blur-sm border border-stone-300/50 rounded-2xl text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-transparent transition-all duration-200 text-sm md:text-base"
//               />
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="relative flex-1 md:flex-none">
//                 <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
//                 <select
//                   value={statusFilter}
//                   onChange={(e) => setStatusFilter(e.target.value)}
//                   className="w-full md:w-auto pl-11 pr-10 py-3 bg-white/80 backdrop-blur-sm border border-stone-300/50 rounded-2xl text-stone-700 appearance-none focus:outline-none focus:ring-2 focus:ring-rose-400/50 focus:border-transparent transition-all duration-200 text-sm md:text-base"
//                 >
//                   <option value="all">All Orders</option>
//                   <option value="placed">Placed</option>
//                   <option value="shipped">Shipped</option>
//                   <option value="delivered">Delivered</option>
//                   <option value="cancelled">Cancelled</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Desktop Table (md and larger) */}
//         <div className=" hidden md:block bg-white border border-stone-200 rounded-lg">
//           {/* {filteredOrders.length === 0 ? (
//             <div className="text-center py-16">
//               <Package className=" w-16 text-stone-300 mx-auto mb-4" />
//               <h3 className="text-xl font-semibold text-stone-700 mb-2">No orders found</h3>
//               <p className="text-stone-500">Try adjusting your search or filter criteria</p>
//             </div>
//           ) : ( */}
//             <div className="relative overflow-x-auto">
//               <table className="w-full table-fixed border-collapse">
//                 <thead  className="bg-stone-100>
//                   <tr className="bg-stone-50 sticky top-0 border-b border-stone-200/50">
//                     <th className="w-[10%] text-left py-3 px-4 lg:px-6 text-stone-600 font-semibold text-sm uppercase tracking-wider">
//                       Order ID
//                     </th>
//                     <th className="w-[30%]text-left py-3 px-4 lg:px-6 text-stone-600 font-semibold text-sm uppercase tracking-wider">
//                       Customer
//                     </th>
//                     <th className="w-[10%] text-left py-3 px-4 lg:px-6 text-stone-600 font-semibold text-sm uppercase tracking-wider">
//                       Products
//                     </th>
//                     <th className="w-[10%] text-left py-3 px-4 lg:px-6 text-stone-600 font-semibold text-sm uppercase tracking-wider">
//                       Total
//                     </th>
//                     <th className="w-[10%]text-left py-3 px-4 lg:px-6 text-stone-600 font-semibold text-sm uppercase tracking-wider">
//                       Payment
//                     </th>
//                     <th className="w-[10%]text-left py-3 px-4 lg:px-6 text-stone-600 font-semibold text-sm uppercase tracking-wider">
//                       Status
//                     </th>
//                     <th className="w-[15%]text-left py-3 px-4 lg:px-6 text-stone-600 font-semibold text-sm uppercase tracking-wider">
//                       Change Status
//                     </th>
//                     <th className="w-[10%]text-left py-3 px-4 lg:px-6 text-stone-600 font-semibold text-sm uppercase tracking-wider">
//                       Date

//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {/* {filteredOrders.map((order, index) => (
//                     <tr
//                       key={order.id}
//                       className={`transition-all duration-200 hover:bg-stone-50/50 ${index % 2 === 0 ? "bg-white/30" : "bg-stone-50/30"
//                         }`}
//                     >
//                       <td className="py-4 px-6">
//                         <div className="flex items-center">
//                           <div className="font-mono text-sm text-stone-900 font-medium bg-stone-100/50 px-3 py-1 rounded-lg">
//                             #{order.id.toString().slice(0, 8)}
//                           </div>
//                         </div>
//                       </td>
//                       <td className="py-4 px-6">
//                         <div className="flex items-center gap-3">
//                           <div className="h-8 w-8 bg-gradient-to-br from-stone-100 to-stone-200 rounded-full flex items-center justify-center">
//                             <User className="h-4 w-4 text-stone-600" />
//                           </div>
//                           <div>
//                             <p className="font-semibold text-stone-900">{order.userName}</p>
//                             <p className="text-xs text-stone-500">{order.userEmail}</p>
//                           </div>
//                         </div>
//                       </td> */}

//                       {filteredOrders.map((order, index) => {
//   const totalItems = (order.items || []).reduce(
//     (sum, item) => sum + Number(item.quantity || 0),
//     0
//   );
//                       <td className="py-4 px-6 hidden lg:table-cell">
//                         <button
//                           onClick={() => navigate(`/admin/orders/${order.id}/items`)}
//                           className="text-sm font-medium text-pink-600 hover:text-pink-700 hover:underline"
//                         >
//                           {totalItems} item{totalItems > 1 ? "s" : ""}
//                         </button>
//                       </td>

//                       <td className="py-3 px-4 lg:px-6">
//                         <div className="font-bold text-lg text-stone-900">₹{order.total}</div>
//                       </td>
//                       <td className="py-4 px-6">
//                         <div className="flex items-center gap-2 text-sm">
//                           <CreditCard className="h-4 w-4 text-stone-400" />
//                           <span className="font-medium text-stone-700">{order.paymentMethod}</span>
//                         </div>
//                       </td>
//                       <td className="py-4 px-6">
//                         <span
//                           className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${order.status === "placed"
//                             ? "bg-blue-100/50 text-blue-700 ring-1 ring-blue-200/50"
//                             : order.status === "shipped"
//                               ? "bg-amber-100/50 text-amber-700 ring-1 ring-amber-200/50"
//                               : order.status === "delivered"
//                                 ? "bg-emerald-100/50 text-emerald-700 ring-1 ring-emerald-200/50"
//                                 : "bg-rose-100/50 text-rose-700 ring-1 ring-rose-200/50"
//                             }`}
//                         >
//                           {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
//                         </span>
//                       </td>
//                       <td className="py-4 px-6">
//                         <select
//                           value={order.status}
//                           onChange={(e) =>
//                             updateOrderStatus(order.id, order.userId, e.target.value)
//                           }
//                           disabled={order.status === "delivered"}
//                           className={`w-full px-3 py-1.5 text-sm rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-rose-400/50 ${order.status === "delivered"
//                             ? "bg-stone-100/50 border-stone-300/50 text-stone-400 cursor-not-allowed"
//                             : "bg-white/80 border-stone-300/50 text-stone-700 hover:border-rose-300"
//                             }`}
//                         >
//                           <option value="placed">Placed</option>
//                           <option value="shipped">Shipped</option>
//                           <option value="delivered">Delivered</option>
//                           <option value="cancelled">Cancelled</option>
//                         </select>
//                       </td>
//                       <td className="py-4 px-6">
//                         <div className="flex items-center gap-2 text-sm text-stone-600">
//                           <Calendar className="h-4 w-4" />
//                           {new Date(order.date).toLocaleDateString("en-IN", {
//                             day: "numeric",
//                             month: "short",
//                             year: "numeric",
//                           })}
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>

        // {/* Mobile Card Layout (small screens) */}
        // <div className="block md:hidden space-y-4">
        //   {filteredOrders.length === 0 ? (
        //     <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-stone-200/50 p-8 text-center">
        //       <Package className="h-12 w-12 text-stone-300 mx-auto mb-3" />
        //       <h3 className="text-lg font-semibold text-stone-700 mb-2">No orders found</h3>
        //       <p className="text-stone-500 text-sm">Try adjusting your search or filter criteria</p>
        //     </div>
        //   ) : (
        //     filteredOrders.map((order) => (
        //       <div
        //         key={order.id}
        //         className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-stone-200/50 p-4 space-y-4 transition-all duration-200 hover:shadow-xl"
        //       >
        //         {/* Order Header */}
        //         <div className="flex items-start justify-between">
        //           <div>
        //             <div className="font-mono text-sm font-medium text-stone-900 bg-stone-100/50 px-3 py-1 rounded-lg inline-block">
        //               #{order.id.toString().slice(0, 8)}
        //             </div>
        //             <div className="flex items-center gap-2 mt-2">
        //               <Calendar className="h-4 w-4 text-stone-400" />
        //               <span className="text-xs text-stone-600">
        //                 {new Date(order.date).toLocaleDateString("en-IN", {
        //                   day: "numeric",
        //                   month: "short",
        //                   year: "numeric",
        //                 })}
        //               </span>
        //             </div>
        //           </div>
        //           <span
        //             className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${order.status === "placed"
        //               ? "bg-blue-100/50 text-blue-700 ring-1 ring-blue-200/50"
        //               : order.status === "shipped"
        //                 ? "bg-amber-100/50 text-amber-700 ring-1 ring-amber-200/50"
        //                 : order.status === "delivered"
        //                   ? "bg-emerald-100/50 text-emerald-700 ring-1 ring-emerald-200/50"
        //                   : "bg-rose-100/50 text-rose-700 ring-1 ring-rose-200/50"
        //               }`}
        //           >
        //             {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        //           </span>
        //         </div>

        //         {/* Customer Info */}
        //         <div className="flex items-center gap-3 p-3 bg-stone-50/50 rounded-xl">
        //           <div className="h-10 w-10 bg-gradient-to-br from-stone-100 to-stone-200 rounded-full flex items-center justify-center flex-shrink-0">
        //             <User className="h-5 w-5 text-stone-600" />
        //           </div>
        //           <div className="min-w-0">
        //             <p className="font-semibold text-stone-900 truncate">{order.userName}</p>
        //             <p className="text-xs text-stone-500 truncate">{order.userEmail}</p>
        //           </div>
        //         </div>

        //         {/* Products */}
        //         <div className="space-y-2">
        //           <h4 className="text-sm font-medium text-stone-700">Products</h4>
        //           <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
        //             {order.items.map((item, idx) => (
        //               <div
        //                 key={idx}
        //                 className="flex items-center gap-3 p-3 bg-white/50 border border-stone-200/50 rounded-xl"
        //               >
        //                 <img
        //                   src={item.image}
        //                   alt={item.name}
        //                   className="h-14 w-14 rounded-lg object-cover border border-stone-200 flex-shrink-0"
        //                   onError={(e) => {
        //                     e.target.src = "https://via.placeholder.com/56?text=No+Image";
        //                   }}
        //                 />
        //                 <div className="flex-1 min-w-0">
        //                   <p className="text-sm font-medium text-stone-800 truncate">{item.name}</p>
        //                   <div className="flex items-center justify-between mt-1">
        //                     <span className="text-xs text-stone-500">Quantity: {item.quantity}</span>
        //                     {item.price && (
        //                       <span className="text-xs font-medium text-stone-700">
        //                         ₹{item.price}
        //                       </span>
        //                     )}
        //                   </div>
        //                 </div>
        //               </div>
        //             ))}
        //           </div>
        //         </div>

        //         {/* Order Summary */}
        //         <div className="grid grid-cols-2 gap-4 p-3 bg-stone-50/50 rounded-xl">
        //           <div>
        //             <p className="text-xs text-stone-500">Total Amount</p>
        //             <p className="text-lg font-bold text-stone-900">₹{order.total}</p>
        //           </div>
        //           <div>
        //             <p className="text-xs text-stone-500">Payment Method</p>
        //             <div className="flex items-center gap-1.5 mt-1">
        //               <CreditCard className="h-4 w-4 text-stone-400" />
        //               <span className="text-sm font-medium text-stone-700">{order.paymentMethod}</span>
        //             </div>
        //           </div>
        //         </div>

        //         {/* Status Update */}
        //         <div className="pt-3 border-t border-stone-200/50">
        //           <label className="block text-sm font-medium text-stone-700 mb-2">
        //             Update Status
        //           </label>
        //           <div className="relative">
        //             <select
        //               value={order.status}
        //               onChange={(e) => updateOrderStatus(order.id, order.userId, e.target.value)}
        //               disabled={order.status === "delivered"}
        //               className={`w-full pl-4 pr-10 py-3 text-sm rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-rose-400/50 appearance-none ${order.status === "delivered"
        //                 ? "bg-stone-100/50 border-stone-300/50 text-stone-400 cursor-not-allowed"
        //                 : "bg-white/80 border-stone-300/50 text-stone-700 hover:border-rose-300"
        //                 }`}
        //             >
        //               <option value="placed">Placed</option>
        //               <option value="shipped">Shipped</option>
        //               <option value="delivered">Delivered</option>
        //               <option value="cancelled">Cancelled</option>
        //             </select>
        //             <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
        //           </div>
        //         </div>
        //       </div>
        //     ))
        //   )}
        // </div>

//         {/* Stats Footer */}
//         <div className="flex flex-col sm:flex-row justify-between text-sm text-stone-500 pt-4 border-t">
//           <div>
//             Showing <span className="font-semibold text-stone-700">{filteredOrders.length}</span>{" "}
//             of <span className="font-semibold text-stone-700">{orders.length}</span> orders
//           </div>
//           <div className="text-xs">
//             Updated just now
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default OrderList;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../Service/api";
import {
  Filter,
  Search,
  Calendar,
  User,
  Package,
  CreditCard,
  Loader2,
} from "lucide-react";

function OrderList() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  /* ---------------- FETCH ORDERS ---------------- */
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data: users } = await api.get("/user");

        const allOrders = users.flatMap(user =>
          (user.orders || []).map(order => ({
            ...order,
            userId: user.id,
            userName: user.name,
            userEmail: user.email,
            productCount: order.items?.reduce(
              (sum, item) => sum + Number(item.quantity || 0),
              0
            ),
          }))
        );

        setOrders(allOrders);
        setFilteredOrders(allOrders);
      } catch (err) {
        console.error("Failed to fetch orders", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  /* ---------------- FILTER ---------------- */
  useEffect(() => {
    let result = [...orders];

    if (statusFilter !== "all") {
      result = result.filter(o => o.status === statusFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        o =>
          o.id.toString().includes(q) ||
          o.userName.toLowerCase().includes(q) ||
          o.userEmail.toLowerCase().includes(q)
      );
    }

    setFilteredOrders(result);
  }, [orders, statusFilter, searchQuery]);
  const getStatusStyle = (status) => {
    switch (status) {
      case "placed":
        return "bg-blue-100 text-blue-700 ring-1 ring-blue-300";
      case "shipped":
        return "bg-amber-100 text-amber-700 ring-1 ring-amber-300";
      case "delivered":
        return "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-300";
      case "cancelled":
        return "bg-rose-100 text-rose-700 ring-1 ring-rose-300";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };


  /* ---------------- UPDATE STATUS ---------------- */
  const updateOrderStatus = async (orderId, userId, newStatus) => {
    try {
      const { data: user } = await api.get(`/user/${userId}`);

      const updatedOrders = user.orders.map(o =>
        o.id === orderId ? { ...o, status: newStatus } : o
      );

      await api.patch(`/user/${userId}`, { orders: updatedOrders });

      setOrders(prev =>
        prev.map(o =>
          o.id === orderId ? { ...o, status: newStatus } : o
        )
      );
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-rose-400" />
        <span className="ml-3">Loading orders...</span>
      </div>
    );
  }

  return (
    <div className="p-6 bg-stone-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Orders</h1>

      {/* SEARCH + FILTER */}
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            className="w-full pl-10 py-2 rounded-lg border"
            placeholder="Search order / user / email"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="border rounded-lg px-3"
        >
          <option value="all">All</option>
          <option value="placed">Placed</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="hidden md:block bg-white rounded-lg border overflow-x-auto">
        <table className="w-full">
          <thead className="bg-stone-100">
            <tr>
              <th className="p-3 text-left">Order ID</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3">Products</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3">Change</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map(order => (
              <tr key={order.id} className="border-t hover:bg-stone-50">
                <td className="p-3 font-mono">#{order.id}</td>

                <td className="p-3">
                  <p className="font-medium">{order.userName}</p>
                  <p className="text-xs text-gray-500">{order.userEmail}</p>
                </td>

                {/* ✅ PRODUCT COUNT */}
                <td className="p-3 text-center">
                  <button
                    className="text-rose-600 hover:underline"
                    onClick={() =>
                      navigate(`/admin/orders/${order.id}/items`)
                    }
                  >
                    {order.productCount} item
                    {order.productCount > 1 && "s"}
                  </button>
                </td>

                <td className="p-3 font-bold">₹{order.total}</td>

                {/* <td className="p-3 capitalize">{order.status}</td> */}
                <td className="p-3">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(order.status)}`}
                  >
                    {order.status}
                  </span>
                </td>


                <td className="p-3">
                  <select
                    value={order.status}
                    disabled={order.status === "delivered"}
                    onChange={e =>
                      updateOrderStatus(
                        order.id,
                        order.userId,
                        e.target.value
                      )
                    }
                    className="border rounded px-2 py-1"
                  >
                    <option value="placed">Placed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>

                <td className="p-3 text-sm">
                  {new Date(order.date).toLocaleDateString("en-IN")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
{/* MOBILE ORDERS (small screens) */}
<div className="block md:hidden space-y-4">
  {filteredOrders.length === 0 ? (
    <div className="bg-white rounded-xl p-6 text-center shadow">
      <Package className="h-10 w-10 text-gray-300 mx-auto mb-2" />
      <p className="text-gray-600">No orders found</p>
    </div>
  ) : (
    filteredOrders.map((order) => (
      <div
        key={order.id}
        className="bg-white rounded-xl shadow border p-4 space-y-4"
      >
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <p className="font-mono text-sm font-semibold">
              #{order.id.toString().slice(0, 8)}
            </p>
            <p className="text-xs text-gray-500">
              {new Date(order.date).toLocaleDateString("en-IN")}
            </p>
          </div>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(
              order.status
            )}`}
          >
            {order.status}
          </span>
        </div>

        {/* User */}
        <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
          <User className="h-5 w-5 text-gray-500" />
          <div>
            <p className="font-medium">{order.userName}</p>
            <p className="text-xs text-gray-500">{order.userEmail}</p>
          </div>
        </div>

        {/* Products */}
        <button
          className="text-rose-600 text-sm underline"
          onClick={() =>
            navigate(`/admin/orders/${order.id}/items`)
          }
        >
          {order.productCount} item{order.productCount > 1 && "s"}
        </button>

        {/* Total */}
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">Total</p>
          <p className="font-bold text-lg">₹{order.total}</p>
        </div>

        {/* Status Update */}
        <select
          value={order.status}
          disabled={order.status === "delivered"}
          onChange={(e) =>
            updateOrderStatus(order.id, order.userId, e.target.value)
          }
          className="w-full border rounded-lg py-2 px-3"
        >
          <option value="placed">Placed</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
    ))
  )}
</div>

      {/* FOOTER */}
      <p className="text-sm mt-4">
        Showing <b>{filteredOrders.length}</b> of <b>{orders.length}</b> orders
      </p>
    </div>
  );
}

export default OrderList;
