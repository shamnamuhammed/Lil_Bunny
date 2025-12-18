import React from 'react'
import { BrowserRouter, Routes,Route,useLocation } from 'react-router-dom'
import AuthProvider from './Context/AuthContext'
import WhishlistProvider from './Context/WhishContext'
import Home from './NonAuth/Home'
import ProductDetailes from './NonAuth/ProductDetailes'
import Login from './Auth/Login'
import Registration from './Auth/Registration'
import { ProtectedRoute, PublicNoAdmin, PublicUserRoute } from './NonAuth/ProtectRoute'
import Cart from './NonAuth/Cart'
import Whishlist from './NonAuth/Whishlist'
import OrderHistory from './NonAuth/Order/OrderHistory'
import ShippingAddress from './NonAuth/Order/ShippingAddress'


import About from './Pages/About'
import Navabar from './Pages/Navabar'
// import Product from './NonAuth/Product'
import CartProvider from './Context/CartContext'
import Profile from './NonAuth/Profile'
import Product from './NonAuth/Product'
// import Layout from './Admin/Components/Layout'
// import AdminDashboard from './Admin/Pages/Dashboard'
// import UsersPage from './Admin/Users'
// import Layout from './Admin/Components/Layout'
function LayoutWrapper(){
  const location =useLocation()
  const hideNavabar=
  location.pathname==="/user"||
  location.pathname==="/orders"||
  location.pathname==="/products"||
  location.pathname==="/login"||
  location.pathname==="/register"
  return(
    <>
    {!hideNavabar && <Navabar/>}
    <Routes>
      {/* ---------------public page-------------------- */}

      <Route path="/home" element={<PublicNoAdmin><Home/></PublicNoAdmin>}/>
      <Route path="/" element={<PublicNoAdmin><Home/></PublicNoAdmin>}/>
      <Route path="/products" element={<PublicNoAdmin><Product/></PublicNoAdmin>}/>
      <Route path="/shop" element={<PublicNoAdmin><Product/></PublicNoAdmin>}/>
      <Route path="/product/:id" element={<PublicNoAdmin><ProductDetailes/></PublicNoAdmin>}/>
      <Route path="/about" element={<PublicNoAdmin><About/></PublicNoAdmin>}/>

{/* -----------------------Admin Dashboard -------------*/}

{/* <Route path="/" element={<Layout/>}/>
<Route index element={<AdminDashboard/>}/>
<Route path="/users" element={<UsersPage/>}/>
<Route path="/products" element={<ProductsPag/>}/>
<Route path="/orders" element={<Layout/>}/>
<Route path="/revenue" element={<RevenueP/>}/> */}
      {/* --------------Login/Register-------------- */}
      <Route path="/login" element={<PublicUserRoute><Login/></PublicUserRoute>}/>
      <Route path="/register" element={<PublicUserRoute><Registration/></PublicUserRoute>}/>

      {/* ------------------User only protected route------------ */}
      <Route path="/cart" element={<ProtectedRoute><Cart/></ProtectedRoute>}/>
      <Route path="/wishlist" element={<ProtectedRoute><Whishlist/></ProtectedRoute>}/>
      <Route path="/OrderHistory" element={<ProtectedRoute><OrderHistory/></ProtectedRoute>}/>
      <Route path="/shippingaddress" element={<ProtectedRoute><ShippingAddress/></ProtectedRoute>}/>
      <Route path="/profile" element={<Profile/>}/>
      
    </Routes>
    </>
  )
}
function App() {
  return (
    <div>
     <AuthProvider>
      <CartProvider>
        <WhishlistProvider>
          <LayoutWrapper/>
        
        </WhishlistProvider>
      </CartProvider>
     </AuthProvider>
    </div>
  )
}

export default App
