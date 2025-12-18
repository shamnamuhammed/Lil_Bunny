
import React, { useContext, useRef, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaHeart, FaShoppingCart, FaUser, FaBars, FaTimes, FaHome, FaInfoCircle, FaStore, FaSignOutAlt, FaShoppingBag } from 'react-icons/fa';
import { Cartcontext } from '../Context/CartContext';
import { Wishcontext } from '../Context/WhishContext';
import { AuthContext } from '../Context/AuthContext';



function Navabar() {

const { user, logout,setUser } = useContext(AuthContext);
const { cart ,cartlength} = useContext(Cartcontext);
const { wish,wishLength } = useContext(Wishcontext);


  // State for dropdown and mobile menu
  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const menuRef = useRef();
  const navigate = useNavigate();
  const location = useLocation();

  // Calculate cart item count
  const cartCount = cart?.items?.reduce((total, item) => total + item.quantity, 0) || 0;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenu(false);
  }, [location.pathname]);
 

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Mobile menu button */}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <button
              type="button"
              onClick={() => setMobileMenu(!mobileMenu)}
              className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:text-pink-500 hover:bg-pink-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-pink-500"
            >
              <span className="absolute -inset-0.5"></span>
              <span className="sr-only">Open main menu</span>
              {mobileMenu ? (
                <FaTimes className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <FaBars className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Logo and brand */}
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center">
              <Link to="/" className="flex items-center space-x-2">
                <div className="h-10 w-10 rounded-full bg-linear-to-br from-pink-100 to-pink-200 flex items-center justify-center">
                  <svg className="h-6 w-6 text-pink-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div>
                  <span className="text-xl font-bold font-amatic text-pink-500">Lil_Bunny</span>
                  <p className="text-xs text-gray-500 hidden sm:block">Premium Baby Products</p>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                <Link
                  to="/"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === '/' 
                      ? 'bg-pink-50 text-pink-600' 
                      : 'text-gray-700 hover:text-pink-500 hover:bg-pink-50'
                  }`}
                >
                  <FaHome className="inline mr-2" />
                  Home
                </Link>
                <Link
                  to="/about"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === '/about' 
                      ? 'bg-pink-50 text-pink-600' 
                      : 'text-gray-700 hover:text-pink-500 hover:bg-pink-50'
                  }`}
                >
                  <FaInfoCircle className="inline mr-2" />
                  About
                </Link>
                <Link
                  to="/shop"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === '/products' 
                      ? 'bg-pink-50 text-pink-600' 
                      : 'text-gray-700 hover:text-pink-500 hover:bg-pink-50'
                  }`}
                >
                  <FaStore className="inline mr-2" />
                  Shop
                </Link>
              </div>
            </div>
          </div>

          {/* Right side icons */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0 space-x-4">
          

            {/* Wishlist */}
<div className="relative">
  <Link
    to="/wishlist"
    className="relative p-2 text-gray-700 hover:text-pink-500 rounded-full hover:bg-pink"
  >
    <span className="sr-only">View wishlist</span>

    {/* ❤️ Heart Icon */}
    <FaHeart className="h-5 w-5" />

    {/* 🔢 Wishlist Count Badge */}
    {wishLength > 0 && (
      <span className="
        absolute -top 5 -right-6 bottom-4
        bg-pink-500 text-white text-xs
        rounded-full h-5 w-5
        flex items-center justify-center
        animate-pulse
      ">
        {wishLength > 9 ? "9+" : wishLength}
      </span>
    )}
  </Link>
</div>


            {/* Cart */}
            <div className="relative">
              <Link
                to="/cart"
                className="relative p-2 text-gray-700 hover:text-pink-500 rounded-full hover:bg-pink"
              >
                <span className="sr-only">View cart</span>
                <FaShoppingCart className="h-5 w-5" />
                {cartlength > 0 && (
                  <span className="absolute -top 5 -right-6 bottom-4
                                 bg-pink-500 text-white text-xs
                                 rounded-full h-5 w-5
                                 flex items-center justify-center
                               animate-pulse">
                    {cartlength > 9 ? '9+' : cartlength}
                  </span>
                )}
              </Link>
            </div>

            {/* Profile dropdown */}
            <div className="relative ml-3" ref={menuRef}>
              <div>
                <button
                  type="button"
                  onClick={() => setOpen(!open)}
                  className="relative flex rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
                >
                  <span className="absolute -inset-1.5"></span>
                  <span className="sr-only">Open user menu</span>
                  <div className="h-8 w-8 rounded-full bg-linear-to-br from-pink-100 to-blue-100 flex items-center justify-center">
                    {user ? (
                      <span className="text-pink-500 font-semibold text-sm">
                        {user.name?.[0] || 'U'}
                      </span>
                    ) : (
                      <FaUser className="h-4 w-4 text-gray-600" />
                    )}
                  </div>
                </button>
              </div>

              {/* Dropdown menu */}
              {open && (
                <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none animate-fadeIn z-10">
                  {user ? (
                    <>
                      <div className="px-4 py-3 border-b">
                        <p className="text-sm font-semibold text-gray-900">Hello, {user.name || 'User'}!</p>
                        {user.email && (
                          <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        )}
                      </div>
                      <Link
                        to="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600"
                        onClick={() => setOpen(false)}
                      >
                        Your Profile
                      </Link>
                      <Link
                        to="/OrderHistory"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600"
                        onClick={() => setOpen(false)}
                      >
                        Orders & Tracking
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 border-t border-gray-100"
                      >
                        <FaSignOutAlt className="inline mr-2" />
                        Sign out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600"
                        onClick={() => setOpen(false)}
                      >
                        Sign in
                      </Link>
                      <Link
                        to="/register"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600 border-t border-gray-100"
                        onClick={() => setOpen(false)}
                      >
                        Create account
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`sm:hidden ${mobileMenu ? 'block' : 'hidden'}`} id="mobile-menu">
        <div className="space-y-1 px-2 pt-2 pb-3 bg-white border-t shadow-lg">
          <Link
            to="/home"
            className={`block rounded-md px-3 py-2 text-base font-medium ${
              location.pathname === '/'
                ? 'bg-pink-50 text-pink-600'
                : 'text-gray-700 hover:text-pink-500 hover:bg-pink-50'
            }`}
            onClick={() => setMobileMenu(false)}
          >
            <FaHome className="inline mr-3" />
            Home
          </Link>
          <Link
            to="/about"
            className={`block rounded-md px-3 py-2 text-base font-medium ${
              location.pathname === '/about'
                ? 'bg-pink-50 text-pink-600'
                : 'text-gray-700 hover:text-pink-500 hover:bg-pink-50'
            }`}
            onClick={() => setMobileMenu(false)}
          >
            <FaInfoCircle className="inline mr-3" />
            About
          </Link>
          <Link
            to="/products"
            className={`block rounded-md px-3 py-2 text-base font-medium ${
              location.pathname === '/products'
                ? 'bg-pink-50 text-pink-600'
                : 'text-gray-700 hover:text-pink-500 hover:bg-pink-50'
            }`}
            onClick={() => setMobileMenu(false)}
          >
            <FaStore className="inline mr-3" />
            Shop
          </Link>

          {/* Mobile auth links */}
          <div className="border-t border-gray-200 pt-4 pb-3">
            {user ? (
              <>
                <div className="flex items-center px-4">
                  <div className="h-10 w-10 rounded-full bg-linear-to-br from-pink-100 to-blue-100 flex items-center justify-center">
                    <span className="text-pink-500 font-semibold">
                      {user.name?.[0] || 'U'}
                    </span>
                  </div>
                  <div className="ml-3">
                    <div className="text-base font-medium text-gray-800">
                      {user.name || 'User'}
                    </div>
                    <div className="text-sm font-medium text-gray-500">
                      {user.email}
                    </div>
                  </div>
                </div>
                <div className="mt-3 space-y-1">
                  <Link
                    to="/profile"
                    className="block rounded-md px-3 py-2 text-base font-medium text-gray-500 hover:text-pink-500 hover:bg-pink-50"
                    onClick={() => setMobileMenu(false)}
                  >
                    Your Profile
                  </Link>
                  <Link
                    to="/OrderHistory"
                    className="block rounded-md px-3 py-2 text-base font-medium text-gray-500 hover:text-pink-500 hover:bg-pink-50"
                    onClick={() => setMobileMenu(false)}
                  >
                    Orders
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left rounded-md px-3 py-2 text-base font-medium text-red-600 hover:text-red-500 hover:bg-red-50"
                  >
                    Sign out
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-1">
                <Link
                  to="/login"
                  className="block rounded-md px-3 py-2 text-base font-medium text-gray-500 hover:text-pink-500 hover:bg-pink-50"
                  onClick={() => setMobileMenu(false)}
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="block rounded-md px-3 py-2 text-base font-medium text-gray-500 hover:text-pink-500 hover:bg-pink-50"
                  onClick={() => setMobileMenu(false)}
                >
                  Create account
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navabar;