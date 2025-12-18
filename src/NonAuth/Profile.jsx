import React, { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
import { FaUserCircle, FaEnvelope, FaUser, FaShoppingBag } from "react-icons/fa";
import { Link } from "react-router-dom";

function Profile() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="text-center mt-16">
        <h2 className="text-xl font-semibold text-gray-700">
          Please login to view your profile.
        </h2>
        <Link
          to="/login"
          className="mt-4 inline-block bg-pink-500 text-white px-5 py-2 rounded-full hover:bg-pink-600"
        >
          Go to Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg border border-pink-100">
      <div className="text-center mb-6">
        <FaUserCircle className="text-pink-400 mx-auto" size={80} />
        <h1 className="text-2xl font-bold text-gray-800 mt-3">
          {user.name || "User"}
        </h1>
        <p className="text-gray-500 text-sm">{user.email}</p>
      </div>

      {/* Profile Details */}
      <div className="space-y-4">
        <div className="flex items-center bg-pink-50 p-4 rounded-xl shadow-sm border border-pink-100">
          <FaUser className="text-pink-500 mr-3" />
          <span className="text-gray-700 font-medium">
            Name: {user.name}
          </span>
        </div>

        <div className="flex items-center bg-pink-50 p-4 rounded-xl shadow-sm border border-ppink-100">
          <FaEnvelope className="text-pink-500 mr-3" />
          <span className="text-gray-700 font-medium">
            Email: {user.email}
          </span>
        </div>

        <Link
          to="/OrderHistory"
          className="flex items-center justify-center bg-pink-500 text-white p-3 rounded-xl shadow hover:bg-pink-600 transition w-full font-medium"
        >
          <FaShoppingBag className="mr-2" />
          View My Orders
        </Link>
      </div>
    </div>
  );
}

export default Profile;
