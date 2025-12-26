import React from "react";

const UserTable = ({ user, onToggleBlock }) => {
  return (
    <div className="overflow-x-auto">
      {/* Desktop Table */}
      <table className="hidden md:table min-w-full border border-gray-200 rounded-lg shadow-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Name
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Email
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Role
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
              Status
            </th>
            <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">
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
              <td className="px-4 py-3 text-sm text-gray-800">
                {user.name}
              </td>

              <td className="px-4 py-3 text-sm text-gray-600">
                {user.email}
              </td>

              <td className="px-4 py-3">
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

              <td className="px-4 py-3">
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

              <td className="px-4 py-3 text-center">
                {!user.isAdmin && (
                  <button
                    onClick={() => onToggleBlock(user)}
                    className={`px-4 py-1.5 rounded-md text-sm font-medium text-white transition-colors duration-200 ${
                      user.isBlock
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                    aria-label={user.isBlock ? `Unblock ${user.name}` : `Block ${user.name}`}
                  >
                    {user.isBlock ? "Unblock" : "Block"}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile/Tablet Card Layout */}
      <div className="md:hidden space-y-4">
        {user.map((user) => (
          <div
            key={user.id}
            className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow duration-200 bg-white"
          >
            <div className="space-y-3">
              {/* Name Field */}
              <div>
                <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  Name
                </div>
                <div className="text-sm text-gray-800 font-medium">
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

              {/* Role and Status in a row for tablet, stacked for mobile */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                {/* Role Field */}
                <div className="flex-1">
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
                <div className="flex-1">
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

              {/* Action Button - Full width on mobile */}
              {!user.isAdmin && (
                <div className="pt-2">
                  <button
                    onClick={() => onToggleBlock(user)}
                    className={`w-full py-2.5 rounded-md text-sm font-medium text-white transition-colors duration-200 ${
                      user.isBlock
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                    aria-label={user.isBlock ? `Unblock ${user.name}` : `Block ${user.name}`}
                  >
                    {user.isBlock ? "Unblock User" : "Block User"}
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {user.length === 0 && (
        <div className="text-center text-gray-500 py-8 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-base">No users found</p>
          <p className="text-sm mt-1">Add users to see them listed here</p>
        </div>
      )}
    </div>
  );
};

export default UserTable;