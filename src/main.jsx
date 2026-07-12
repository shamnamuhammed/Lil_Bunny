import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import App from './App'
import AdminRoutes from './Admin/Routes/AdminRoutes'
import AuthProvider from './Context/AuthContext'
// import AuthProvider from './Context/AuthContext'
createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <BrowserRouter>
    <AuthProvider>
     <App/>
     </AuthProvider>
    </BrowserRouter>
  // </StrictMode>,
)
