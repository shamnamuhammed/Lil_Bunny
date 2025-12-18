import React, { useContext } from 'react'

import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'



// ---------------user protector router---------------
export const ProtectedRoute=({children}) =>{
    const {user,loading}=useContext(AuthContext)

    if(loading)return <div>Loading....</div>

    if(!user) return <Navigate to="/login" replace/>

    return children
}
// ------------------------Admin Proctected Route------------------------
export const AdminProtectedRoute=({children})=>{
    const {admin,loading}=useContext(AuthContext)

    if(loading) return <div>Loading.....</div>
    if(!admin || !admin.isAdmin) {
        return <Navigate to="/admin/login" replace/>
    }
    return children
}

// --------public Route --------(used for login/register)
export const PublicUserRoute=({children})=>{
    const{user,loading}=useContext(AuthContext)

    if(loading)return <div>Loading...</div>

    if(user) return <Navigate to="/" replace/>
    return  children
}

// ----------------------Public Page(No Admin Check)----------------
export const PublicNoAdmin=({children})=>{
const {loading}=useContext(AuthContext)

    if(loading)return <div>Loading...</div>
    return children

}
  
