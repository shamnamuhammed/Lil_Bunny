
import React, { useContext, useState, useEffect, useRef } from 'react'
import { Cartcontext } from '../Context/CartContext'
import { Wishcontext } from '../Context/WhishContext'
import { useNavigate } from 'react-router-dom'
import api from '../Service/api'
// import { api } from '../Service/api'


const StrollerIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 20C19.1 20 20 19.1 20 18C20 16.9 19.1 16 18 16C16.9 16 16 16.9 16 18C16 19.1 16.9 20 18 20Z" fill="currentColor" />
        <path d="M6 20C7.1 20 8 19.1 8 18C8 16.9 7.1 16 6 16C4.9 16 4 16.9 4 18C4 19.1 4.9 20 6 20Z" fill="currentColor" />
        <path d="M18.5 15H16.5C15.67 15 15 14.33 15 13.5C15 12.67 15.67 12 16.5 12H18.5C19.33 12 20 12.67 20 13.5C20 14.33 19.33 15 18.5 15Z" fill="currentColor" />
        <path d="M16.5 12H15.83C15.11 10.83 13.83 10 12.35 10H8.5C7.67 10 7 9.33 7 8.5C7 7.67 7.67 7 8.5 7H11.5C12.05 7 12.5 6.55 12.5 6C12.5 5.45 12.05 5 11.5 5H8.5C7.67 5 7 4.33 7 3.5C7 2.67 7.67 2 8.5 2H11.5C13.71 2 15.5 3.79 15.5 6C15.5 6.73 15.28 7.41 14.89 8H16.5C18.43 8 20 9.57 20 11.5C20 13.43 18.43 15 16.5 15Z" fill="currentColor" />
    </svg>
)

const HeartIcon = ({ filled }) => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"}
        stroke="currentColor" strokeWidth="1.5" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z"
            fill={filled ? "currentColor" : "none"} />
    </svg>
)

const SparkleIcon = () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L14.12 8.48L21 9.88L16 14.62L17.24 21L12 17.77L6.76 21L8 14.62L3 9.88L9.88 8.48L12 2Z"
            fill="currentColor" stroke="currentColor" strokeWidth="0.5" />
    </svg>
)

function Product() {
    const [products, setProducts] = useState([])
    const [filteredProducts, setFilteredProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [currentPage, setCurrentPage] = useState(1)
    const [productsPerPage] = useState(3)
    const [searchTerm, setSearchTerm] = useState('')
    const [sortOption, setSortOption] = useState("default")
    const [selectedCategory, setSelectedCategory] = useState("all")
    const [categories, setCategories] = useState([])
    const [animateHeart, setAnimateHeart] = useState(null)

    const { addtocart, cart } = useContext(Cartcontext)
    const { wish, addtowish } = useContext(Wishcontext)
    const navigate = useNavigate()
    const filterBarRef = useRef(null)



    useEffect(() => {
        fetchProducts()
    }, [])

    useEffect(() => {
        filterAndSortProducts()
    }, [products, searchTerm, sortOption, selectedCategory])

    useEffect(() => {
        // Add scroll effect for filter bar
        const handleScroll = () => {
            if (filterBarRef.current) {
                if (window.scrollY > 100) {
                    filterBarRef.current.classList.add('filter-bar-scrolled')
                } else {
                    filterBarRef.current.classList.remove('filter-bar-scrolled')
                }
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const fetchProducts = async () => {
        try {
            setLoading(true)
            const response = await api.get("/products/")
            setProducts(response.data)

            // Extract unique categories from products
            const uniqueCategories = [...new Set(response.data.map(p => p.category).filter(Boolean))]
            setCategories(uniqueCategories)
        } catch (err) {
            console.log(err.message)
        } finally {
            setLoading(false)
        }
    }

    const filterAndSortProducts = () => {
        let filtered = [...products]

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter((p) =>
                (p.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
                (p.description || "").toLowerCase().includes(searchTerm.toLowerCase())
            )
        }

        // 🧸 Category filter
        if (selectedCategory !== "all") {
            filtered = filtered.filter(
                (p) => p.category === selectedCategory
            )
        }

        // Sort option
        switch (sortOption) {
            case "price-low-high":
                filtered.sort((a, b) => a.new_price - b.new_price)
                break
            case "price-high-low":
                filtered.sort((a, b) => b.new_price - a.new_price)
                break
            case "name-a-z":
                filtered.sort((a, b) => a.name.localeCompare(b.name))
                break
            case "name-z-a":
                filtered.sort((a, b) => b.name.localeCompare(a.name))
                break
            default:
                break
        }
        setFilteredProducts(filtered)
        setCurrentPage(1)
    }

    const handleWishlistClick = (product) => {
        addtowish(product)
        setAnimateHeart(product.id)
        setTimeout(() => setAnimateHeart(null), 600)
    }

    // Pagination
    const indexOfLastProduct = currentPage * productsPerPage
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct)
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

    const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1)
    const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1)
    const goToPage = (pageNumber) => setCurrentPage(pageNumber)

    if (loading) {
        return (
            <div className="min-h-screen bgl-linear-to-b from-pink-50 via-white to-lavender-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="relative">
                        <div className="w-32 h-32 rounded-full bg-linear-to-r from-pink-200 to-rose-200 animate-pulse mx-auto mb-8"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <StrollerIcon className="w-16 h-16 text-pink-400 animate-bounce" />
                        </div>
                    </div>
                    <div className="text-2xl font-bold bg-linear-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                        Loading precious items...
                    </div>
                    <p className="text-gray-500 mt-2">Finding the perfect baby essentials for you</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-linear-to-b from-pink-50 via-white to-lavender-50 font-['Poppins']">
            {/* Animated Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-lavender-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
            </div>

            <div className="container mx-auto px-4 py-8 relative z-10">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl md:text-6xl font-bold bg-linear-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-4">
                        Our Baby Products
                    </h1>
                    <p className="text-gray-600 text-xl max-w-2xl mx-auto">
                        Discover precious essentials for your little bunny, curated with love and care
                    </p>
                </div>
                {/* Category Filter */}
                <div className="relative group">
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="px-6 py-3.5 bg-white/80 rounded-2xl border-2 border-pink-100
               focus:border-pink-300 focus:outline-none min-w-[180px]"
                    >
                        <option value="All">All Categories</option>
                        <option value="Clothes">Clothes</option>
                        <option value="Toys">Toys</option>
                        <option value="Carrier">Carrier</option>
                        <option value="Essential">Diapers</option>
                        <option value="Feeding">Feeding</option>
                        <option value="Bath & Care">Bath & Care</option>
                    </select>
                </div>


                {/* Premium Filter Bar */}
                <div
                    ref={filterBarRef}
                    className="sticky top-4 z-50 mb-12 transition-all duration-300"
                >
                    <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-4 shadow-soft-glow border border-white/50">
                        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                            {/* Search Input */}
                            <div className="flex-1 w-full md:w-auto">
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <div className="text-gray-400" />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Search baby products..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3.5 bg-white/70 rounded-2xl border-2 border-pink-100 focus:border-pink-300 focus:ring-2 focus:ring-pink-200 focus:ring-opacity-50 focus:outline-none transition-all duration-300 text-gray-700 placeholder-gray-400"
                                    />
                                </div>
                            </div>


                            {/* Sort Options */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-linear-to-r from-lavender-300 to-purple-300 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                <div className="relative">
                                    <select
                                        value={sortOption}
                                        onChange={(e) => setSortOption(e.target.value)}
                                        className="px-6 py-3.5 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-white focus:border-lavender-200 focus:outline-none focus:ring-2 focus:ring-lavender-100 text-gray-700 appearance-none "
                                    >
                                        <option value="default" className="text-gray-700">Sort by</option>
                                        <option value="price-low-high" className="text-gray-700">Price: Low to High</option>
                                        <option value="price-high-low" className="text-gray-700">Price: High to Low</option>
                                        <option value="name-a-z" className="text-gray-700">Name: A to Z</option>
                                        <option value="name-z-a" className="text-gray-700">Name: Z to A</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                        <svg className="w-5 h-5 text-lavender-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Results Count */}
                        <div className="mt-4 text-center">
                            <span className="inline-flex items-center px-4 py-2 rounded-full bg-linear-to-r from-pink-100 to-rose-100 text-pink-600 font-medium">
                                <SparkleIcon className="w-4 h-4 mr-2" />
                                {filteredProducts.length} precious item{filteredProducts.length !== 1 ? 's' : ''} found
                            </span>
                        </div>
                    </div>
                </div>

                {/* Products Grid */}
                {currentProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
                        {currentProducts.map((product) => {
                            const isInWishlist = wish.some((item) => item.id === product.id)
                            const isInCart = cart.find((item) => item.id === product.id)

                            return (
                                <div
                                    key={product.id}
                                    className="group relative animate-fadeIn"
                                    style={{ animationDelay: `${Math.random() * 0.3}s` }}
                                >
                                    {/* Product Card */}
                                    <div className="bg-linear-to-br from-white to-pink-50/50 rounded-3xl p-6 shadow-soft hover:shadow-glow-pink transition-all duration-500 hover:-translate-y-2 border border-white/70 h-full flex flex-col">
                                        {/* Wishlist Button */}
                                        <button
                                            onClick={() => handleWishlistClick(product)}
                                            className={`absolute top-4 right-4 z-10 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${animateHeart === product.id ? 'animate-heart-pop' : ''
                                                } ${isInWishlist
                                                    ? 'bg-linear-to-br from-pink-100 to-rose-100 text-rose-500 shadow-soft'
                                                    : 'bg-white/80 backdrop-blur-sm text-gray-400 hover:text-pink-400 hover:bg-pink-50/80 shadow-soft'
                                                }`}
                                        >
                                            <HeartIcon filled={isInWishlist} />
                                        </button>

                                        {/* Product Image */}
                                        <div
                                            onClick={() => navigate(`/product/${product.id}`)}
                                            className="relative mb-5 cursor-pointer"
                                        >
                                            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-pink-100 to-rose-100 p-4">
                                                <div className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent rounded-2xl"></div>
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-full h-56 object-cover rounded-xl transform group-hover:scale-105 transition-transform duration-500"
                                                />
                                            </div>

                                            {/* Stock Badge */}
                                            <div className={`absolute bottom-4 left-4 px-3 py-1.5 rounded-full text-xs font-semibold ${product.in_stock
                                                ? 'bg-linear-to-r from-emerald-100 to-green-100 text-emerald-600'
                                                : 'bg-linear-to-r from-rose-100 to-pink-100 text-rose-600'
                                                }`}>
                                                {product.in_stock ? 'In Stock' : 'Out of Stock'}
                                            </div>
                                        </div>

                                        {/* Product Info */}
                                        <div className="flex-1 flex flex-col">
                                            {/* Category Tag */}
                                            <div className="mb-2">
                                                <span className="inline-block px-3 py-1 rounded-full bg-linear-to-r from-pink-100 to-rose-100 text-pink-600 text-xs font-medium">
                                                    {product.category || 'Baby Essentials'}
                                                </span>
                                            </div>

                                            {/* Product Name */}
                                            <h3
                                                onClick={() => navigate(`/product/${product.id}`)}
                                                className="text-xl font-bold text-gray-800 mb-2 cursor-pointer hover:text-pink-500 transition-colors duration-300 line-clamp-2"
                                            >
                                                {product.name}
                                            </h3>

                                            {/* Product Description (if available) */}
                                            {product.description && (
                                                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                                    {product.description}
                                                </p>
                                            )}

                                            {/* Price */}
                                            <div className="mt-auto">
                                                <div className="flex items-baseline mb-4">
                                                    <span className="text-2xl font-bold bg-linear-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                                                        ₹{product.new_price || product.price}
                                                    </span>
                                                    {product.old_price && (
                                                        <span className="ml-2 text-sm text-gray-400 line-through">
                                                            ₹{product.old_price}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Action Buttons */}
                                                <div className="flex gap-3">
                                                    {!isInCart ? (
                                                        <button
                                                            onClick={() => addtocart(product)}
                                                            // disabled={!product.in_stock}
                                                            className="flex-1 py-3 bg-linear-to-r from-pink-400 to-blue-400 hover:from-pink-500 hover:to-blue-500 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white rounded-2xl font-semibold text-sm border border-white/40 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-95 text-center"
                                                        >
                                                            Add to Cart
                                                        </button>
                                                    ) : null}

                                                    <button
                                                        onClick={() => navigate("/shippingAddress", { state: { product } })}
                                                        disabled={!product.in_stock}
                                                        className="flex-1 py-3 bg-linear-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white rounded-2xl font-semibold text-sm border border-white/40 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-95 text-center"
                                                    >
                                                        Buy Now
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Floating Sparkle Effect */}
                                    <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <SparkleIcon className="w-4 h-4 text-yellow-400 animate-spin-slow" />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="bg-white/60 backdrop-blur-lg rounded-3xl p-12 text-center max-w-2xl mx-auto border border-white/50 shadow-soft-glow">
                        <div className="mb-8">
                            <div className="relative w-48 h-48 mx-auto">
                                <div className="absolute inset-0 bg-gradient-linear-br from-pink-100 to-rose-100 rounded-full animate-pulse"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <svg className="w-32 h-32 text-pink-300" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M100 170C138.66 170 170 138.66 170 100C170 61.34 138.66 30 100 30C61.34 30 30 61.34 30 100C30 138.66 61.34 170 100 170Z" fill="#FFE6F1" stroke="#FFB6D9" strokeWidth="2" />
                                        <path d="M85 90C85 94.14 81.64 97.5 77.5 97.5C73.36 97.5 70 94.14 70 90C70 85.86 73.36 82.5 77.5 82.5C81.64 82.5 85 85.86 85 90Z" fill="#FF85C0" />
                                        <path d="M130 90C130 94.14 126.64 97.5 122.5 97.5C118.36 97.5 115 94.14 115 90C115 85.86 118.36 82.5 122.5 82.5C126.64 82.5 130 85.86 130 90Z" fill="#FF85C0" />
                                        <path d="M100 120C107.18 120 113 116.42 113 112C113 107.58 107.18 104 100 104C92.82 104 87 107.58 87 112C87 116.42 92.82 120 100 120Z" fill="#FF85C0" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-gray-800 mb-4">
                            No products found
                        </h3>
                        <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
                            Try adjusting your search or filter to find what you're looking for.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={() => {
                                    setSearchTerm('')
                                    setSelectedCategory('all')
                                    setSortOption('default')
                                }}
                                className="px-8 py-3.5 bg-linear-to-r from-pink-400 to-rose-400 text-white rounded-2xl font-semibold hover:shadow-glow transform hover:scale-105 transition-all duration-300"
                            >
                                Clear Filters
                            </button>
                            <button
                                onClick={() => setSearchTerm('')}
                                className="px-8 py-3.5 bg-white text-pink-500 border-2 border-pink-200 rounded-2xl font-semibold hover:bg-pink-50 transition-all duration-300"
                            >
                                View All Products
                            </button>
                        </div>
                    </div>
                )}

                {/* Premium Pagination */}
                {totalPages > 1 && currentProducts.length > 0 && (
                    <div className="flex flex-col items-center gap-6 mt-16">
                        <div className="flex items-center gap-2">
                            {/* Previous Button */}
                            <button
                                onClick={prevPage}
                                disabled={currentPage === 1}
                                className="px-5 py-3 rounded-2xl bg-white/80 backdrop-blur-sm border-2 border-pink-100 text-pink-600 font-medium hover:bg-pink-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Previous
                            </button>

                            {/* Page Numbers */}
                            <div className="flex items-center gap-2">
                                {[...Array(totalPages)].map((_, i) => {
                                    const pageNumber = i + 1
                                    const isCurrent = currentPage === pageNumber
                                    const showEllipsis = totalPages > 3 &&
                                        ((pageNumber > 2 && pageNumber < currentPage - 1) ||
                                            (pageNumber > currentPage + 1 && pageNumber < totalPages - 2))

                                    if (showEllipsis) {
                                        if (pageNumber === currentPage - 2 || pageNumber === currentPage + 1) {
                                            return <span key={i} className="px-2 text-gray-400">...</span>
                                        }
                                        return null
                                    }

                                    return (
                                        <button
                                            key={i}
                                            onClick={() => goToPage(pageNumber)}
                                            className={`w-12 h-12 rounded-xl font-medium transition-all duration-300 transform hover:scale-110 ${isCurrent
                                                ? 'bg-linear-to-r from-pink-500 to-rose-500 text-white shadow-glow scale-110'
                                                : 'bg-white/70 text-gray-600 hover:bg-pink-50 border border-pink-100'
                                                }`}
                                        >
                                            {pageNumber}
                                        </button>
                                    )
                                })}
                            </div>

                            {/* Next Button */}
                            <button
                                onClick={nextPage}
                                disabled={currentPage === totalPages}
                                className="px-5 py-3 rounded-2xl bg-white/80 backdrop-blur-sm border-2 border-pink-100 text-pink-600 font-medium hover:bg-pink-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center gap-2"
                            >
                                Next
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>

                        {/* Page Info */}
                        <div className="text-center">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-pink-100 to-rose-100 text-pink-600">
                                <SparkleIcon className="w-4 h-4" />
                                Page {currentPage} of {totalPages}
                            </div>
                        </div>
                    </div>
                )}

                {/* Bottom Decoration */}
                <div className="flex justify-center mt-16">
                    <div className="flex gap-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="animate-bounce" style={{ animationDelay: `${i * 0.2}s` }}>
                                <div className="w-3 h-3 rounded-full bg-linear-to-r from-pink-400 to-rose-400"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Custom Styles */}
            <style >{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                @keyframes heartPop {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.3); }
                    100% { transform: scale(1); }
                }
                
                @keyframes spinSlow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                
                .animate-fadeIn {
                    animation: fadeIn 0.5s ease-out forwards;
                }
                
                .animate-heart-pop {
                    animation: heartPop 0.6s ease-out;
                }
                
                .animate-spin-slow {
                    animation: spinSlow 3s linear infinite;
                }
                
                .shadow-soft {
                    box-shadow: 0 10px 40px -10px rgba(255, 182, 193, 0.2);
                }
                
                .shadow-glow {
                    box-shadow: 0 10px 40px -5px rgba(255, 107, 139, 0.3), 0 0 20px rgba(255, 182, 193, 0.2);
                }
                
                .shadow-glow-pink {
                    box-shadow: 0 15px 50px -10px rgba(255, 107, 139, 0.2), 0 0 30px rgba(255, 182, 193, 0.15);
                }
                
                .shadow-soft-glow {
                    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6), 0 20px 60px -20px rgba(255, 182, 193, 0.3);
                }
                
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                
                .filter-bar-scrolled {
                    transform: translateY(-10px);
                    box-shadow: 0 20px 60px -20px rgba(255, 182, 193, 0.4);
                }
                
                .line-clamp-2 {
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                }
            `}</style>
        </div>
    )
}

export default Product