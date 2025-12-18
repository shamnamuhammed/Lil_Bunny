import React, { useContext } from "react";
import { Bell, LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../Context/AuthContext";

function Topbar() {
  const navigate = useNavigate();
  const { admin, setAdmin } = useContext(AuthContext);

  // ---------------- Logout ----------------
  const handleLogout = () => {
    localStorage.removeItem("token");
    setAdmin(null);
    toast.success("Logged out successfully");
    navigate("/admin/login");
  };

  return (
    <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
      {/* Page Title */}
      <h2 className="text-lg font-semibold text-gray-700">
        Admin Dashboard
      </h2>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button className="relative text-gray-600 hover:text-pink-500 transition">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Admin Info */}
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-full bg-pink-100 flex items-center justify-center">
            <User className="text-pink-500" size={18} />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-gray-700">
              {admin?.name || "Admin"}
            </p>
            <p className="text-xs text-gray-500">Administrator</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
}

export default Topbar;
