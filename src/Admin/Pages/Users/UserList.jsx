// import React, { useEffect, useState } from "react";
// import UserTable from "./Components/UserTable";
// import { api } from "../../../service/api";
// import { toast } from "react-toastify";

// const UserList = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch users
//   const fetchUsers = async () => {
//     try {
//       const res = await api.get("/users");
//       setUsers(res.data);
//     } catch (error) {
//       toast.error("Failed to fetch users");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // Block / Unblock user
//   const handleToggleBlock = async (user) => {
//     try {
//       await api.patch(`/users/${user.id}`, {
//         isBlock: !user.isBlock,
//       });

//       toast.success(
//         user.isBlock ? "User unblocked" : "User blocked"
//       );

//       fetchUsers();
//     } catch (error) {
//       toast.error("Action failed");
//     }
//   };

//   if (loading) {
//     return <div className="text-center py-10">Loading users...</div>;
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-gray-800">
//           User Management
//         </h1>
//         <span className="text-sm text-gray-500">
//           Total Users: {users.length}
//         </span>
//       </div>

//       {/* Table */}
//       <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
//         <UserTable users={users} onToggleBlock={handleToggleBlock} />
//       </div>
//     </div>
//   );
// };

// export default UserList;
import React, { useEffect, useState } from "react";
// import { api } from "../../../service/api";
import { toast } from "react-toastify";
import api from "../../../Service/api";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ---------------- Fetch Users ----------------
  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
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
      await api.patch(`/users/${user.id}`, {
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
          Total Users: {users.length}
        </span>
      </div>

      {/* User Table */}
      <div className="bg-white rounded-xl shadow border border-gray-100 overflow-x-auto">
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
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t hover:bg-gray-50 transition"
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
                    <button
                      onClick={() => toggleBlockUser(user)}
                      className={`px-4 py-1.5 rounded-md text-sm font-medium text-white ${
                        user.isBlock
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-red-600 hover:bg-red-700"
                      }`}
                    >
                      {user.isBlock ? "Unblock" : "Block"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No users found
          </div>
        )}
      </div>
    </div>
  );
};

export default UserList;
