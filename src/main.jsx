import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import App from './App'
import AdminRoutes from './Admin/Routes/AdminRoutes'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route
       path="/*" element={<App/>}/>
      <Route path="/admin/*" element={<AdminRoutes/>}/>
    </Routes>
      
      <AdminRoutes />
    </BrowserRouter>
  </StrictMode>,
)
