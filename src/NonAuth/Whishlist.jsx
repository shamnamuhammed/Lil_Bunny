
import React, { useContext } from 'react'
import { Wishcontext } from '../Context/WhishContext'
import { Link } from 'react-router-dom'
// import { api } from '../Service/api'

function Whishlist() {
    const { wish, addtowish } = useContext(Wishcontext)

    if (!wish) return null

    return (
        <div className="min-h-screen bg-linear-to-b from-pink-50 to-rose-50 p-4 md:p-8">
            {/* Glassmorphism Container */}
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="glassmorphism-card rounded-3xl p-6 md:p-8 mb-8 text-center">
                    {/* Bunny Heart Icon */}
                    <div className="relative inline-flex items-center justify-center w-28 h-28 mb-6">
                        <div className="absolute inset-0 bg-linear-to-br from-pink-200 to-rose-200 rounded-full blur-xl opacity-70"></div>
                        <div className="relative w-24 h-24 bg-linear-to-br from-pink-100 to-rose-100 rounded-full flex items-center justify-center border-4 border-white/50 shadow-lg">
                            {/* Bunny Heart Icon */}
                            <svg 
                                className="w-14 h-14 text-rose-400"
                                viewBox="0 0 24 24" 
                                fill="currentColor"
                            >
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                                {/* Bunny ears */}
                                <path d="M9 7L8 5 7 7z" fill="white"/>
                                <path d="M17 7L16 5 15 7z" fill="white"/>
                            </svg>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-rose-900 mb-3">
                        🐰 Lil_Bunny Wishlist
                    </h1>
                    
                    <div className="inline-flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full mb-4">
                        <span className="text-rose-700 font-medium">
                            {wish.length === 0 
                                ? "Your wishlist is empty"
                                : `You have ${wish.length} adorable item${wish.length > 1 ? "s" : ""} saved`}
                        </span>
                        {wish.length > 0 && (
                            <span className="bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                {wish.length}
                            </span>
                        )}
                    </div>
                    
                    <p className="text-rose-600/80 max-w-md mx-auto">
                        Save all your favorite baby essentials in one cozy place
                    </p>
                </div>

                {/* Wishlist Items Grid */}
                {wish.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {wish.map((product) => (
                            <div 
                                key={product.id} 
                                className="group relative glassmorphism-card rounded-2xl p-5 hover:scale-[1.02] transition-all duration-300"
                            >
                                {/* Product Image Container */}
                                <div className="relative overflow-hidden rounded-xl mb-4 bg-linear-to-br from-pink-50 to-white">
                                    <img 
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-48 object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                                    />
                                    
                                    {/* Remove Button */}
                                    <button 
                                        onClick={() => addtowish(product)}
                                        className="absolute top-3 right-3 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-rose-500 hover:scale-110 transition-all duration-300 group/remove"
                                        aria-label="Remove from wishlist"
                                    >
                                        <svg
                                            className="w-5 h-5 text-rose-400 group-hover/remove:text-white transition-colors duration-300"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                            />
                                        </svg>
                                    </button>
                                </div>

                                {/* Product Info */}
                                <div className="space-y-3">
                                    <h2 className="font-semibold text-rose-900 text-lg line-clamp-1">
                                        {product.name}
                                    </h2>
                                    
                                    {product.description && (
                                        <p className="text-sm text-rose-600/70 line-clamp-2">
                                            {product.description}
                                        </p>
                                    )}
                                    
                                    {/* Price and Actions */}
                                    <div className="flex items-center justify-between pt-2">
                                        {product.price && (
                                            <div className="flex items-baseline gap-1">
                                                <span className="text-xs text-rose-500">$</span>
                                                <span className="text-2xl font-bold text-rose-700">
                                                    {product.price}
                                                </span>
                                            </div>
                                        )}
                                        
                                        <button className="px-4 py-2 bg-linear-to-r from-pink-500 to-rose-500 text-white text-sm font-medium rounded-full hover:shadow-lg hover:shadow-rose-200 transition-all duration-300">
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                                
                                {/* Decorative Corner */}
                                <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-linear-to-br from-pink-200/20 to-rose-200/20 rounded-full blur-xl"></div>
                            </div>
                        ))}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="glassmorphism-card rounded-3xl p-8 md:p-12 text-center max-w-2xl mx-auto">
                        {/* Cute Bunny Illustration */}
                        <div className="relative w-48 h-48 mx-auto mb-8">
                            <div className="absolute inset-0 bg-linear-to-br from-pink-200/30 to-rose-200/30 rounded-full"></div>
                            <div className="relative w-full h-full flex items-center justify-center">
                                {/* Bunny Face */}
                                <div className="relative w-32 h-32 bg-linear-to-br from-pink-100 to-rose-100 rounded-full border-8 border-white">
                                    {/* Ears */}
                                    <div className="absolute -top-8 left-4 w-8 h-12 bg-pink-200 rounded-t-full"></div>
                                    <div className="absolute -top-8 right-4 w-8 h-12 bg-pink-200 rounded-t-full"></div>
                                    {/* Eyes */}
                                    <div className="absolute top-10 left-6 w-4 h-4 bg-rose-700 rounded-full"></div>
                                    <div className="absolute top-10 right-6 w-4 h-4 bg-rose-700 rounded-full"></div>
                                    {/* Nose */}
                                    <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-3 h-2 bg-rose-400 rounded-full"></div>
                                    {/* Mouth */}
                                    <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-rose-400 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                        
                        <h3 className="text-3xl font-bold text-rose-900 mb-4">
                            Oh no, it's empty!
                        </h3>
                        <p className="text-rose-600/80 mb-8 max-w-md mx-auto">
                            Your Lil_Bunny wishlist is waiting for adorable baby essentials. 
                            Start adding items you'd love to save for later!
                        </p>
                        
                        <button className="group relative px-8 py-4 bg-linear-to-r from-pink-500 to-rose-500 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-rose-200 transition-all duration-300">
                            <span className="flex items-center gap-2">
                                <Link to="/shop">
                                Start Shopping
                                </Link>
                                <svg 
                                    className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                        </button>
                        
                        <div className="mt-8 text-sm text-rose-500/70">
                            🎀 Tip: Click the heart icon on any product to add it here!
                        </div>
                    </div>
                )}
            </div>

            {/* Add this to your global CSS or as a style tag */}
            <style>{`
                .glassmorphism-card {
                    background: rgba(255, 255, 255, 0.7);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    box-shadow: 
                        0 8px 32px rgba(251, 182, 206, 0.1),
                        inset 0 0 0 1px rgba(255, 255, 255, 0.6);
                }
                
                .line-clamp-1 {
                    overflow: hidden;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 1;
                }
                
                .line-clamp-2 {
                    overflow: hidden;
                    display: -webkit-box;
                    -webkit-box-orient: vertical;
                    -webkit-line-clamp: 2;
                }
            `}</style>
        </div>
    )
}

export default Whishlist