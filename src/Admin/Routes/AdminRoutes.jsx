import React, { useContext } from 'react'
import AdminLayout from '../Layout/AdminLayout'
import Dashboard from '../Pages/Dashboard/Dashboard'
import UserList from '../Pages/Users/UserList'
import ProductList from '../Pages/Products/ProductList'
import OrderList from '../Pages/Orders/OrderList'
import { Navigate, Route, Routes } from 'react-router-dom'
import ProductForm from '../Pages/Products/ProductForm'
import Analytics from '../Pages/Analytics/Analytics'
import { AuthContext } from '../../Context/AuthContext'
import Login from '../../Auth/Login'
import OrderItems from '../Pages/Orders/OrderItems'
// import Analytics from "../Pages/Dashboard/Analytics";


function AdminRoutes() {
  const { user, admin, loading } = useContext(AuthContext);

  if (loading) return null;
  if (!user && !admin) {
    return <Navigate to="/" replace />;
  }
  if (user && !user.isAdmin) {
    return <Navigate to="/" replace />;
  }

  if (!admin && !user?.isAdmin) {
    return <Navigate to="/" />;
  }





  return (
    <Routes>
      {/* <Route path="/admin/*" element={<AdminRoutes/>}/>
            <Route path="/login" element={<Login/>}/> */}
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />

        <Route path="users" element={<UserList />} />
        <Route path="products" element={<ProductList />} />
        <Route path="products/new" element={<ProductForm />} />
        <Route path="products/edit/:id" element={<ProductForm />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="orders" element={<OrderList />} />
        <Route
          path="orders/:orderId/items"
          element={<OrderItems />}
        />

      </Route>
    </Routes>
  )
}

export default AdminRoutes