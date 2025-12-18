import React from 'react'
import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
<aside className="w-64 bg-white shadow-lg fixed h-full">
<h1 className="text-2xl font-bold text-pink-500 p-6">Lil_Bunny Admin</h1>


<nav className="flex flex-col gap-2 px-4">
    <NavLink to ="/admin" className="nav">Dashboard</NavLink>
    <NavLink to ="/admin/users" className="nav">Users</NavLink>
    <NavLink to ="/admin/products" className="nav">Products</NavLink>
    <NavLink to ="/admin/orders" className="nav">Orders</NavLink>
    <NavLink to="/admin/analytics" className="nav">Analytics</NavLink>

    </nav> 
    </aside> 
)
}

export default Sidebar