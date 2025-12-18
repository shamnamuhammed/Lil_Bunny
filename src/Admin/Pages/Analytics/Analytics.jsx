import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import api from "../../../Service/api";
import ErrorBox from "../../Components/ErrorBox";
import LoadingSkeleton from "../../Components/LoadingSkeleton";
import PageHeader from "../../Components/PageHeader";

const COLORS = ["#ec4899", "#6366f1", "#22c55e", "#f97316", "#14b8a6"];

function Analytics() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ---------------- Fetch Analytics Data ----------------
  const fetchAnalytics = async () => {
    try {
      setLoading(true);

      const [ordersRes, productsRes, usersRes] = await Promise.all([
        api.get("/orders"),
        api.get("/product"),
        api.get("/users"),
      ]);

      setOrders(ordersRes.data || []);
      setProducts(productsRes.data || []);
      setUsers(usersRes.data || []);
      setError(null);
    } catch (err) {
      setError("Failed to load analytics data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  if (loading) return <LoadingSkeleton rows={6} />;

  if (error)
    return <ErrorBox message={error} onRetry={fetchAnalytics} />;

  // ---------------- Data Transformations ----------------

  // Revenue per order
  const revenueData = orders.map((order, index) => ({
    name: `Order ${index + 1}`,
    revenue:
      order.items?.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
      ) || 0,
  }));

  // Orders count
  const ordersData = orders.map((_, index) => ({
    name: `Day ${index + 1}`,
    orders: index + 1,
  }));

  // Products by category
  const categoryMap = {};
  products.forEach((p) => {
    categoryMap[p.category] =
      (categoryMap[p.category] || 0) + 1;
  });

  const categoryData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  // User growth
  const userGrowthData = users.map((_, index) => ({
    name: `User ${index + 1}`,
    users: index + 1,
  }));

  // ---------------- UI ----------------
  return (
    <div className="space-y-8">
      <PageHeader title="Analytics Overview" />

      {/* Revenue Chart */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold mb-4 text-gray-700">
          Revenue Trend
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#ec4899"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Orders & Users */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Orders */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-semibold mb-4 text-gray-700">
            Orders Count
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={ordersData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Users */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-semibold mb-4 text-gray-700">
            User Growth
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#22c55e"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Distribution */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold mb-4 text-gray-700">
          Products by Category
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              outerRadius={120}
              label
            >
              {categoryData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analytics;
