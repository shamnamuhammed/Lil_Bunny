
import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { toast } from "react-toastify";
// import { api } from "../../Service/api";
import { 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  Clock,
  ShoppingBag,
  ChevronRight,
  Baby
} from "lucide-react";
import api from "../../Service/api";

function OrderHistory() {
  const { user, setUser } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load orders from API
  const fetchOrders = async () => {
    if (!user?.id) {
      setOrders([]);
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.get(`/user/${user.id}`);
      const userOrders = data.orders || [];
      setOrders(userOrders);

      // Update context and localStorage
      const updatedUser = { ...user, orders: userOrders };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    } catch (err) {
      toast.error("Failed to fetch orders. Please try again.");
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [user?.id]);

  // Cancel order
  const handleCancelOrder = async (orderId) => {
    try {
      const updatedOrders = orders.map(order =>
        order.id === orderId ? { ...order, status: "cancelled" } : order
      );

      const updatedUser = { ...user, orders: updatedOrders };

      // Update user orders in DB
      await api.patch(`/user/${user.id}`, { orders: updatedOrders });

      setOrders(updatedOrders);
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      toast.success("Order cancelled successfully!");
    } catch (err) {
      toast.error("Failed to cancel order");
      console.error(err);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      placed: { color: "bg-blue-50 text-blue-600 border-blue-200", icon: <Clock size={14} />, text: "Placed" },
      delivered: { color: "bg-green-50 text-green-600 border-green-200", icon: <CheckCircle size={14} />, text: "Delivered" },
      cancelled: { color: "bg-red-50 text-red-600 border-red-200", icon: <XCircle size={14} />, text: "Cancelled" },
      shipped: { color: "bg-purple-50 text-purple-600 border-purple-200", icon: <Truck size={14} />, text: "Shipped" }
    };
    const config = statusConfig[status] || statusConfig.placed;
    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border ${config.color}`}>
        {config.icon} {config.text}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p>Loading your orders...</p>
    </div>
  );

  if (!orders.length) return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <Baby className="w-16 h-16 text-pink-300 animate-bounce" />
      <h2 className="mt-4 text-xl font-semibold">No orders yet 🧸</h2>
      <p className="text-gray-600">Start shopping to place your first order!</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-linear-to-b from-pink-50 to-blue-50 pt-20 pb-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-br from-pink-100 to-blue-100 rounded-2xl mb-4 shadow-sm">
            <ShoppingBag className="w-8 h-8 text-pink-400" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Your Order History</h1>
          <p className="text-gray-600">Track, view, and manage all your orders</p>
        </div>

        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 mb-6">
            {/* Order Header */}
            <div className="p-6 border-b border-gray-100 bg-linear-to-r from-pink-50/50 to-blue-50/50 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-gray-800">Order #{order.id}</h3>
                <p className="text-gray-600 text-sm">Placed on {formatDate(order.date)}</p>
              </div>
              {getStatusBadge(order.status)}
            </div>

            {/* Order Items */}
            <div className="p-6 space-y-4">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50/50">
                  <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-white p-1 shadow-sm">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-medium text-gray-800 truncate">{item.name}</h5>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <span>Qty: {item.quantity}</span>
                      <span className="text-pink-500 font-semibold">₹{item.new_price} each</span>
                      <span className="ml-auto font-semibold">₹{(item.new_price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cancel Order Button */}
            {order.status !== "cancelled" && order.status !== "delivered" && (
              <div className="p-6 border-t border-gray-100 text-right">
                <button
                  onClick={() => handleCancelOrder(order.id)}
                  className="px-6 py-2.5 bg-linear-to-r from-red-50 to-pink-50 text-red-600 rounded-full font-semibold border border-red-200 hover:from-red-100 hover:to-pink-100 hover:border-red-300 transition-all duration-300 flex items-center gap-2"
                >
                  <XCircle size={18} /> Cancel Order
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderHistory;
