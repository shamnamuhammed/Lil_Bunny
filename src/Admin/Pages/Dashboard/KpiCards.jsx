import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
// import api from '../../../Service/api'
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

            const [usersRes, productsRes, ordersRes] = await Promise.all([
                api.get("/users"),
                api.get("/product"),
                api.get("/orders"),
            ])

            const users = usersRes.data || []
            const products = productsRes.data || []
            const orders = ordersRes.data || []

            setTotalUsers(users.length)
            setTotalProducts(products.length)
            setTotalOrders(orders.length)

            // ✅ Revenue calculation (qty × price)
            const revenue = orders.reduce((sum, order) => {
                const orderTotal =
                    order?.items?.reduce(
                        (acc, item) => acc + (item.price || 0) * (item.qty || 1),
                        0
                    ) || 0

                return sum + orderTotal
            }, 0)

            setTotalRevenue(revenue)
        } catch (err) {
            console.error(err)
            setError("Failed to load dashboard data")
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                    <div
                        key={i}
                        className="h-32 bg-gray-200 rounded-xl animate-pulse"
                    />
                ))}
            </div>
        )
    }

    if (error) {
        return (
            <div className="text-red-500 bg-red-50 p-4 rounded-lg">
                {error}
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
                title="Total Users"
                value={totalUsers}
                icon={<Users className="text-pink-500" />}
                growth={12}
                onClick={() => navigate("/admin/users")}
            />

            <StatCard
                title="Total Products"
                value={totalProducts}
                icon={<Package className="text-blue-500" />}
                growth={8}
                onClick={() => navigate("/admin/products")}
            />

            <StatCard
                title="Total Orders"
                value={totalOrders}
                icon={<ShoppingCart className="text-green-500" />}
                growth={15}
                onClick={() => navigate("/admin/orders")}
            />

            <StatCard
                title="Total Revenue"
                value={`₹${totalRevenue.toLocaleString()}`}
                icon={<IndianRupee className="text-purple-500" />}
                growth={20}
                onClick={() => navigate("/admin/orders")}
            />
        </div>
    )
}




export default KpiCards