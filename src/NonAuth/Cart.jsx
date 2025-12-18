
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Cartcontext } from "../Context/CartContext";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";

function Cart() {
  const navigate = useNavigate();

  const { cart, removeFromCart, increaseQty, decreaseQty } =
    useContext(Cartcontext);
  const { placeOrder,user } = useContext(AuthContext);

  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
const safeCart = Array.isArray(cart) ? cart : [];

  const total = safeCart.reduce((sum, item) => {
    const price = item.new_price || item.price || 0;
    return sum + price * (item.quantity || 1);
  }, 0);

  const handleCheckout = async () => {
      console.log("Place order clicked");
  console.log("User:", user);
  console.log("Cart:", cart);
    if (!address.trim()) {
      toast.error("Please enter your shipping address!");
      return;
    }

    if (cart.length === 0) {
      toast.error("Cart is empty!");
      return;
    }

    try {
      await placeOrder({
        address,
        paymentMethod,
        cart,
      });

      toast.success("Checkout successful!");
      navigate("/OrderHistory");
    } catch (err) {
      console.error(err);
      toast.error("Checkout failed. Try again!");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-6">Add some cute baby products to your cart!</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-pink-50 p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">Shopping Cart</h1>
          <p className="text-gray-600">
            {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8"></div>

        {/* CART ITEMS */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => {
            const price = item.new_price || item.price || 0;
            const subtotal = price * (item.quantity || 1);

            return (
              <div
                key={item.cartid || item.id}
                className="relative bg-white p-6 rounded-xl shadow"
              >

                <div className="flex gap-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <p className="text-gray-600 mb-2">{item.description}</p>

                    <div className="flex items-center gap-4">
                      <button
                        onClick={() =>
                          decreaseQty(item.cartid || item.id)
                        }
                        disabled={item.quantity <= 1}
                        className={`w-10 h-10 rounded-lg font-bold ${item.quantity <= 1
                          ? "bg-gray-200"
                          : "bg-pink-200"
                          }`}
                      >
                        -
                      </button>

                      <span className="font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQty(item.cartid || item.id)
                        }
                        className="w-10 h-10 rounded-lg bg-pink-200 font-bold"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeFromCart(item.cartid || item.id)}

                        className="absolute top-3 right-3 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full
             flex items-center justify-center
             hover:bg-rose-500 hover:scale-110
             transition-all duration-300 group/cart"
                        aria-label="Remove from cart"
                      >
                        <svg
                          className="w-5 h-5 text-rose-400 group-hover/cart:text-white transition-colors duration-300"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>


                    </div>
                  </div>
                </div>
                  <div className="flex justify-end pr-2">
                    <span className="font-bold text-pink-600 text-lg">
                      ₹{subtotal.toFixed(2)}
                    </span>
                  </div>
              </div>
            );
          })}
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white p-6 rounded-xl shadow h-fit">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>

          <div className="flex justify-between mb-3">
            <span>Subtotal</span>
            <span className="font-bold">₹{total.toFixed(2)}</span>
          </div>

          <textarea
            placeholder="Enter shipping address"
            className="w-full border rounded-lg p-3 mb-4"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <div className="space-y-2 mb-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) =>
                  setPaymentMethod(e.target.value)
                }
              />
              Cash on Delivery
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="Online"
                checked={paymentMethod === "Online"}
                onChange={(e) =>
                  setPaymentMethod(e.target.value)
                }
              />
              Online Payment
            </label>
          </div>

          <button
          type="button"
            onClick={handleCheckout}
            className="w-full bg-linear-to-r from-pink-500 via-purple-500 to-blue-500 text-white py-3 rounded-lg font-bold hover:from-pink-600 hover:via-purple-600 hover:to-blue-600 transition-all duration-300"

          >
            Proceed to Checkout
          </button>

          <Link
            to="/shop"
            className="block text-center mt-4 underline"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
