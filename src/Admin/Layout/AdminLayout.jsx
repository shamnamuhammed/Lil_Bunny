import React from 'react'
import Sidebar from './sidebar'
import { Outlet } from 'react-router-dom'
import Topbar from './Topbar'

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-gray-50">
        <Sidebar/> 
              <div className="flex-1 ml-64">
        <Topbar />

        <main className="flex-1 p-6">
            <Outlet />
        </main>
        </div>

    </div>
  )
}

export default AdminLayout