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
import ErrorBox from "../../Components/ErrorBox";
import { LoadingSkeleton } from "../../Components/LoadingSkeleton";
import PageHeader from "../../Components/PageHeader";
import api from "../../../Service/api";

const COLORS = ["#ec4899", "#6366f1", "#22c55e", "#f97316", "#14b8a6"];

function Analytics() {
  const [orders, setOrders] = useState([]);
  const [product, setProduct] = useState([]);
  const [user, setUser] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ---------------- Fetch Analytics Data ----------------
  const fetchAnalytics = async () => {
    try {
      setLoading(true);

      const [productRes, userRes] = await Promise.all([
        api.get("/product"),
        api.get("/user"),
      ]);
      
      // Extract orders from users
      const allOrders = userRes.data.flatMap((user) =>
        (user.orders || []).map((order) => ({
          ...order,
          userId: user.id,
        }))
      );

      setOrders(allOrders);
      setProduct(productRes.data || []);
      setUser(userRes.data || []);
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
        (sum, item) => sum + item.new_price * item.quantity,
        0
      ) || 0,
  }));

  // Orders count
  const ordersData = orders.map((order, index) => ({
    name: `Order ${index + 1}`,
    orders: index + 1,
  }));

  // Products by category
  const categoryMap = {};
  product.forEach((p) => {
    categoryMap[p.category] =
      (categoryMap[p.category] || 0) + 1;
  });

  const categoryData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  // User growth
  const userGrowthData = user.map((_, index) => ({
    name: `User ${index + 1}`,
    user: index + 1,
  }));

  // ---------------- UI ----------------
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className=" w-full space-y-6 md:space-y-8">
        <PageHeader title="Analytics Overview" />

        {/* Revenue Chart */}
        <div className="bg-white rounded-xs shadow p-4 md:p-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-4">
            Revenue Trend
          </h3>
          <div className="h-[160px] sm:h-[180px] md:h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  fontSize={10}
                  tick={{ fill: '#6b7280' }}
                  className="text-xs"
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  fontSize={10}
                  tick={{ fill: '#6b7280' }}
                  className="text-xs"
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    fontSize: '11px',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                  formatter={(value) => [`₹${value}`, 'Revenue']}
                />
                <Legend 
                  wrapperStyle={{ 
                    fontSize: '11px',
                    paddingTop: '8px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#f52a8fff"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Orders & Users */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Orders */}
          <div className="bg-white rounded-xl shadow p-4 md:p-6">
            <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-4">
              Orders Count
            </h3>
            <div className="h-[200px] sm:h-[240px] md:h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ordersData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    fontSize={9}
                    tick={{ fill: '#6b7280' }}
                    className="text-xs"
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    fontSize={9}
                    tick={{ fill: '#6b7280' }}
                    className="text-xs"
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      fontSize: '11px',
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                    formatter={(value) => [value, 'Orders']}
                  />
                  <Bar 
                    dataKey="orders" 
                    fill="#6366f1" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Users */}
          <div className="bg-white rounded-xl shadow p-4 md:p-6">
            <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-4">
              User Growth
            </h3>
            <div className="h-[260px] sm:h-[240px] md:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    fontSize={9}
                    tick={{ fill: '#6b7280' }}
                    className="text-xs"
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis 
                    fontSize={9}
                    tick={{ fill: '#6b7280' }}
                    className="text-xs"
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      fontSize: '11px',
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                    formatter={(value) => [value, 'Users']}
                  />
                  <Line
                    type="monotone"
                    dataKey="user"
                    stroke="#19a04aff"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-white rounded-xl shadow p-4 md:p-6">
          <h3 className="text-lg md:text-xl font-semibold text-gray-700 mb-4">
            Products by Category
          </h3>
          <div className="h-[280px] sm:h-[320px] md:h-[340px]">
            <ResponsiveContainer width="100%" height="100%" >
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={40}
                  paddingAngle={2}
                  label={(entry) => entry.name}
                  labelLine={false}
                >
                  {categoryData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value, name) => [`${value} products`, name]}
                  contentStyle={{ 
                    fontSize: '11px',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend 
                  wrapperStyle={{ 
                    fontSize: '11px'
                  }}
                  layout="horizontal"
                  verticalAlign="bottom"
                  align="center"
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
