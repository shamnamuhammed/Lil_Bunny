import React from 'react'
import AdminLayout from '../Layout/AdminLayout'
import Dashboard from '../Pages/Dashboard/Dashboard'
import UserList from '../Pages/Users/UserList'
import ProductList from '../Pages/Products/ProductList'
import OrderList from '../Pages/Orders/OrderList'
import { AdminProtectedRoute } from '../../NonAuth/ProtectRoute'
import { Route, Routes } from 'react-router-dom'
import ProductForm from '../Pages/Products/ProductForm'
import Analytics from '../Pages/Analytics/Analytics'

function AdminRoutes() {
  return (
    <Routes>
        <Route path="/" element={
            <AdminProtectedRoute><AdminLayout/></AdminProtectedRoute>}/>
        <Route index element={<Dashboard/>}/>
        <Route path="users" element={<UserList/>}/>
        <Route path="products" element={<ProductList/>}/>
        <Route path="products/new" element={<ProductForm/>} />
        <Route path="products/edit/:id" element={<ProductForm />} />
        <Route path="analytics" element={<Analytics />} />

        <Route path="orders" element={<OrderList/>}/>
    </Routes>
  )
}

export default AdminRoutes