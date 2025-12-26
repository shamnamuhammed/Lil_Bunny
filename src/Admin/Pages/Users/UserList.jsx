import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../../Service/api";
import { Lock, Unlock } from "lucide-react";
import { Trash2 } from "lucide-react";

const UserList = () => {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(true);

  // ---------------- Fetch Users ----------------
  const fetchUsers = async () => {
    try {
      const res = await api.get("/user");
      setUser(res.data);
    } catch (error) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ---------------- Block / Unblock User ----------------
  const toggleBlockUser = async (user) => {
    try {
      await api.patch(`/user/${user.id}`, {
        isBlock: !user.isBlock,
      });

      toast.success(
        user.isBlock ? "User unblocked successfully" : "User blocked successfully"
      );

      fetchUsers();
    } catch (error) {
      toast.error("Action failed");
    }
  };

  // --------------Delete User----------------
  const deleteUser = async (userId) => {
    try {
      await api.delete(`/user/${userId}`);
      toast.success("User deleted successfully");

      setUser((prev) => prev.filter((u) => u.id !== userId));
    } catch (error) {
      console.error("Delete failed", error);
      toast.error("Failed to delete user");
    }
  };

  if (loading) {
    return <div className="text-center py-10">Loading users...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          User Management
        </h1>
        <span className="text-sm text-gray-500">
          Total Users: {user.length}
        </span>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-5 py-3 text-left text-sm font-semibold text-gray-700">
                Name
              </th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-gray-700">
                Email
              </th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-gray-700">
                Role
              </th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-gray-700">
                Status
              </th>
              <th className="px-5 py-3 text-center text-sm font-semibold text-gray-700">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {user.map((user) => (
              <tr
                key={user.id}
                className="border-t hover:bg-gray-50 transition-colors duration-200"
              >
                <td className="px-5 py-3 text-sm text-gray-800">
                  {user.name}
                </td>

                <td className="px-5 py-3 text-sm text-gray-600">
                  {user.email}
                </td>

                <td className="px-5 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.isAdmin
                        ? "bg-purple-100 text-purple-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {user.isAdmin ? "Admin" : "User"}
                  </span>
                </td>

                <td className="px-5 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.isBlock
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {user.isBlock ? "Blocked" : "Active"}
                  </span>
                </td>

                <td className="px-5 py-3 text-center">
                  {!user.isAdmin && (
                    <div className="flex justify-center items-center space-x-2">
                      <button
                        onClick={() => toggleBlockUser(user)}
                        className={`p-2 rounded-full transition-colors duration-200 ${
                          user.isBlock
                            ? "text-green-600 hover:bg-green-50 hover:text-green-700"
                            : "text-red-600 hover:bg-red-50 hover:text-red-700"
                        }`}
                        title={user.isBlock ? "Unblock User" : "Block User"}
                        aria-label={user.isBlock ? "Unblock User" : "Block User"}
                      >
                        {user.isBlock ? <Unlock size={18} /> : <Lock size={18} />}
                      </button>

                      <button
                        onClick={() => deleteUser(user.id)}
                        className="p-2 rounded-full text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors duration-200"
                        title="Delete User"
                        aria-label="Delete User"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {user.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No users found
          </div>
        )}
      </div>

      {/* Mobile & Tablet Card Layout */}
      <div className="md:hidden space-y-4">
        {user.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <div className="space-y-4">
              {/* Name Field */}
              <div>
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  Name
                </div>
                <div className="text-sm font-medium text-gray-800">
                  {user.name}
                </div>
              </div>

              {/* Email Field */}
              <div>
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  Email
                </div>
                <div className="text-sm text-gray-600 break-words">
                  {user.email}
                </div>
              </div>

              {/* Role and Status Row */}
              <div className="grid grid-cols-2 gap-4">
                {/* Role Field */}
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                    Role
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.isAdmin
                        ? "bg-purple-100 text-purple-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {user.isAdmin ? "Admin" : "User"}
                  </span>
                </div>

                {/* Status Field */}
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                    Status
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.isBlock
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {user.isBlock ? "Blocked" : "Active"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              {!user.isAdmin && (
                <div className="pt-2">
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                    Actions
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleBlockUser(user)}
                      className={`flex-1 flex items-center justify-center py-2.5 rounded-lg transition-colors duration-200 ${
                        user.isBlock
                          ? "bg-green-50 text-green-700 hover:bg-green-100"
                          : "bg-red-50 text-red-700 hover:bg-red-100"
                      }`}
                      aria-label={user.isBlock ? "Unblock User" : "Block User"}
                    >
                      {user.isBlock ? (
                        <>
                          <Unlock size={16} className="mr-2" />
                          Unblock
                        </>
                      ) : (
                        <>
                          <Lock size={16} className="mr-2" />
                          Block
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => deleteUser(user.id)}
                      className="flex-1 flex items-center justify-center py-2.5 rounded-lg bg-gray-50 text-red-700 hover:bg-red-50 hover:text-red-800 transition-colors duration-200"
                      aria-label="Delete User"
                    >
                      <Trash2 size={16} className="mr-2" />
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {user.length === 0 && (
          <div className="text-center py-8 text-gray-500 bg-white rounded-xl border border-gray-200 p-4">
            No users found
          </div>
        )}
      </div>
    </div>
  );
};

export default UserList;