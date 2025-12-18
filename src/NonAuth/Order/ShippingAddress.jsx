

import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { toast } from "react-toastify";
import { AuthContext } from "../../Context/AuthContext";

function ShippingAddress() {
  const navigate = useNavigate();
  const location = useLocation();
  const { placeOrder, user } = useContext(AuthContext);

  const buyNowProduct = location.state?.product || null;

  const [itemsToCheckout, setItemsToCheckout] = useState(
    buyNowProduct ? [buyNowProduct] : user?.cart || []
  );

  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");

  useEffect(() => {
    if (!buyNowProduct) setItemsToCheckout(user?.cart || []);
  }, [user?.cart, buyNowProduct]);

  if (itemsToCheckout.length === 0) {
    return (
      <div className="text-center py-20 text-gray-500 text-xl">
        Your cart is empty!
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    if (!address.trim()) {
      toast.error("Please enter your shipping address!");
      return;
    }

    try {
      await placeOrder({ product: buyNowProduct, address, paymentMethod });
      toast.success("Order placed successfully!");
      navigate("/cart");
    } catch (err) {
      console.log(err);
      toast.error("Failed to place order. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 py-10 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-3xl p-8 border border-pink-100">
        {/* Page Header */}
        <h2 className="text-3xl font-bold text-center text-pink-600 mb-6">
          Checkout
        </h2>

        {/* Items Summary */}
        <div className="mb-6 bg-pink-100 p-4 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold text-pink-700 mb-2">Items:</h3>
          {itemsToCheckout.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-white p-3 rounded-xl shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div>
                <h4 className="font-semibold text-gray-700">{item.name}</h4>
                <p className="text-gray-500 text-sm">₹{item.new_price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Address Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-pink-700 mb-2">
            Shipping Address
          </h3>
          <textarea
            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-400 focus:outline-none shadow-sm"
            rows="4"
            placeholder="Enter your complete address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          ></textarea>
        </div>

        {/* Payment Section */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-pink-700 mb-2">
            Payment Method
          </h3>

          <div className="flex gap-6 items-center">
            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="radio"
                name="payment"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="accent-pink-500"
              />
              Cash on Delivery
            </label>

            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="radio"
                name="payment"
                value="Online"
                checked={paymentMethod === "Online"}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="accent-pink-500"
              />
              Online Payment
            </label>
          </div>
        </div>

        {/* Place Order Button */}
      
      </div>
      
<button
          onClick={handlePlaceOrder}
          className="w-full py-4 bg-linear-to-r from-pink-500 to-rose-500 text-white rounded-2xl text-lg font-semibold shadow-lg hover:shadow-2xl hover:opacity-90 transition-all duration-300"
        >
            <Link to ="/cart">
            Place Order    

            </Link>

        </button>
        
    </div>
  );
}

export default ShippingAddress;


