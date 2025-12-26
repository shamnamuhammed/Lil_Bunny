import React, { useContext, useEffect, useState } from 'react'
// import KpiCards from './KpiCards'

import api from '../../../Service/api';
import { AuthContext } from '../../../Context/AuthContext';
// import Analytics from '../Analytics/Analytics';
import KpiCards from "./KpiCards"
import Analytics from '../Analytics/Analytics';
function Dashboard() {
  const {  admin } = useContext(AuthContext);
  // const currentAdmin = admin || (user?.isAdmin ? user : null);
  const [stats, setStats] = useState
  ({
    user: 0,
    product: 0,
    orders: 0,
  });
    useEffect(() => {
        if (!admin) return;

    const fetchStats = async () => {
      try {
        const [userRes, productRes] = await Promise.all([
          api.get("/user"),
          api.get("/product"),
        ])
          // Orders are inside users
        const totalOrders = userRes.data.reduce(
          (sum, user) => sum + (user.orders?.length || 0),
          0
        );

setStats({
  user: userRes.data.length,
  product: productRes.data.length,
  orders: totalOrders,
})
} catch (error) {
        console.error("Failed to fetch dashboard stats", error);
      }
    };

    fetchStats();
  }, [admin]);


  return (
    <div className="flex-1 w-full md:p-6 lg:p-8 space-y-8">
      {/* <RevenueCards stats={stats}/> */}
        <KpiCards/>
        {/* <Charts/> */}
        <Analytics/>
        </div>
  )
}

export default Dashboard