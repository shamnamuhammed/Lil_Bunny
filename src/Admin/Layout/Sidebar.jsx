
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiMenu, 
  FiX, 
  FiHome, 
  FiUsers, 
  FiPackage, 
  FiShoppingCart, 
  FiBarChart2 
} from 'react-icons/fi';

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { to: "/admin", label: "Dashboard", icon: <FiHome /> },
    { to: "/admin/users", label: "Users", icon: <FiUsers /> },
    { to: "/admin/products", label: "Products", icon: <FiPackage /> },
    { to: "/admin/orders", label: "Orders", icon: <FiShoppingCart /> },
    { to: "/admin/analytics", label: "Analytics", icon: <FiBarChart2 /> }
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-pink-500 text-white shadow-lg"
      >
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0
          w-64  h-screen bg-white shadow-lg fixed h-full z-40
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0  lg:h-screen
        `}>
        {/* className="w-64 min-h-screen bg-white border-r border-gray-200 shrink-0"> */}
      
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-pink-500">Lil_Bunny Admin</h1>
        </div>

        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-lg
                transition-all duration-200
                hover:bg-pink-50 hover:text-pink-600
                ${isActive 
                  ? 'bg-pink-100 text-pink-600 font-medium border-l-4 border-pink-500' 
                  : 'text-gray-700'
                }
              `}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Responsive bottom info for mobile */}
        {/* <div className="absolute bottom-0 left-0 right-0 p-4 border-t lg:hidden"> */}
          <div className="absolute bottom-0 w-full p-4 border-t text-center text-sm text-gray-500">
  © 2024 Lil_Bunny Admin
</div>
        {/* </div> */}
      
</aside>
      {/* Main content area */}
      {/* <div className="lg:ml-64 p-4 min-h-screen">
        {/* Your main content goes here */}
        {/* <div className="pt-16 lg:pt-0"> */} 
          {/* This is where your page content will be rendered */}
        {/* </div> */}
      {/* </div> */}
    </>
  );
}

export default Sidebar;