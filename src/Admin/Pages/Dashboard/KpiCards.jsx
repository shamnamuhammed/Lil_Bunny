import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StatCard from '../../Components/StatCard'
import { IndianRupee, Package, ShoppingCart, Users } from 'lucide-react'
import api from '../../../Service/api'

function KpiCards() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [totalUsers, setTotalUsers] = useState(0)
    const [totalProducts, setTotalProducts] = useState(0)
    const [totalOrders, setTotalOrders] = useState(0)
    const [totalRevenue, setTotalRevenue] = useState(0)

    useEffect(() => {
        fetchKpiData()
    }, [])

    const fetchKpiData = async () => {
        try {
            setLoading(true)
            setError(null)

            const [userRes, productRes] = await Promise.all([
                api.get("/user"),
                api.get("/product"),
            ])

            const users = userRes.data || []
            const products = productRes.data || []
            
            // Calculate totals from user orders
            let totalOrderItems = 0
            let totalRevenue = 0

            users.forEach(user => {
                const userOrders = user.orders || []
                userOrders.forEach(order => {
                    const items = order.items || []
                    items.forEach(item => {
                        // Sum product quantities
                        totalOrderItems += item.quantity || 0
                        // Calculate revenue (price × quantity)
                        totalRevenue += (item.new_price || 0) * (item.quantity || 0)
                    })
                })
            })

            setTotalUsers(users.length)
            setTotalProducts(products.length)
            setTotalOrders(totalOrderItems) // Sum of all product quantities
            setTotalRevenue(totalRevenue)

        } catch (err) {
            console.error("KPI fetch error:", err)
            setError("Failed to load dashboard data. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    // Loading State
    if (loading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[...Array(4)].map((_, i) => (
                    <div
                        key={i}
                        className="min-h-[120px] bg-gray-50 rounded-xl shadow-sm animate-pulse overflow-hidden"
                    >
                        <div className="p-4 md:p-5 h-full flex flex-col justify-between">
                            <div className="flex items-start justify-between">
                                <div className="h-4 w-20 bg-gray-200 rounded"></div>
                                <div className="h-8 w-8 bg-gray-200 rounded-lg"></div>
                            </div>
                            <div>
                                <div className="h-7 w-16 bg-gray-200 rounded mb-3"></div>
                                <div className="flex items-center">
                                    <div className="h-3 w-12 bg-gray-200 rounded"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    // Error State
    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 md:p-5 shadow-sm">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex-1">
                        <h3 className="text-red-800 font-medium text-sm sm:text-base">
                            Unable to load dashboard data
                        </h3>
                        <p className="text-red-600 text-xs sm:text-sm mt-1">{error}</p>
                    </div>
                    <button
                        onClick={fetchKpiData}
                        className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 active:bg-red-300 transition-colors text-sm font-medium whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-red-300 focus:ring-offset-2"
                    >
                        Retry
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {/* Total Users */}
            <div 
                onClick={() => navigate("/admin/users")}
                className="min-h-[120px] bg-white rounded-xl shadow hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
                <div className="p-4 md:p-5 h-full flex flex-col justify-between">
                    <div className="flex items-start justify-between">
                        <h3 className="text-xs sm:text-sm text-gray-500 font-medium tracking-wide">
                            Total Users
                        </h3>
                        <Users className="text-pink-500 h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                    </div>
                    <div>
                        <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">
                            {totalUsers.toLocaleString()}
                        </p>
                        <div className="flex items-center mt-1">
                            <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                                +12%
                            </span>
                            <span className="text-xs text-gray-500 ml-2">vs last month</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Total Products */}
            <div 
                onClick={() => navigate("/admin/products")}
                className="min-h-[120px] bg-white rounded-xl shadow hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
                <div className="p-4 md:p-5 h-full flex flex-col justify-between">
                    <div className="flex items-start justify-between">
                        <h3 className="text-xs sm:text-sm text-gray-500 font-medium tracking-wide">
                            Total Products
                        </h3>
                        <Package className="text-blue-500 h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                    </div>
                    <div>
                        <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">
                            {totalProducts.toLocaleString()}
                        </p>
                        <div className="flex items-center mt-1">
                            <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                                +8%
                            </span>
                            <span className="text-xs text-gray-500 ml-2">vs last month</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Total Orders (sum of product quantities) */}
            <div 
                onClick={() => navigate("/admin/orders")}
                className="min-h-[120px] bg-white rounded-xl shadow hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
                <div className="p-4 md:p-5 h-full flex flex-col justify-between">
                    <div className="flex items-start justify-between">
                        <h3 className="text-xs sm:text-sm text-gray-500 font-medium tracking-wide">
                            Total Orders
                        </h3>
                        <ShoppingCart className="text-green-500 h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                    </div>
                    <div>
                        <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">
                            {totalOrders.toLocaleString()}
                        </p>
                        <div className="flex items-center mt-1">
                            <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                                +15%
                            </span>
                            <span className="text-xs text-gray-500 ml-2">vs last month</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Total Revenue */}
            <div 
                onClick={() => navigate("/admin/orders")}
                className="min-h-[120px] bg-white rounded-xl shadow hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
                <div className="p-4 md:p-5 h-full flex flex-col justify-between">
                    <div className="flex items-start justify-between">
                        <h3 className="text-xs sm:text-sm text-gray-500 font-medium tracking-wide">
                            Total Revenue
                        </h3>
                        <IndianRupee className="text-purple-500 h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                    </div>
                    <div>
                        <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">
                            ₹{totalRevenue.toLocaleString('en-IN', {
                                maximumFractionDigits: 0
                            })}
                        </p>
                        <div className="flex items-center mt-1">
                            <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                                +20%
                            </span>
                            <span className="text-xs text-gray-500 ml-2">vs last month</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default KpiCards