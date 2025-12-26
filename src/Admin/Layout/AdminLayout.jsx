import React from 'react'
import Sidebar from './sidebar'
import { Outlet } from 'react-router-dom'
import Topbar from './Topbar'
function AdminLayout() {
  return (
    <div className="  min-h-screen bg-gray-100 flex">

      <Sidebar />
      <div className="flex flex-col flex-1
        lg:ml-64">
        <Topbar />

        <main className="flex-1 w-full p-6 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}




export default AdminLayout