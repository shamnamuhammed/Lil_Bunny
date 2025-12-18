import React from 'react'
import KpiCards from './KpiCards'
import Charts from './Charts'
import RevenueCards from './RevenueCards'

function Dashboard() {
   const stats = {
    revenue: "₹52,400",
    orders: 186,
    products: 68,
    users: 412,
  }
  return (
    <div className="space-y-6">
        <KpiCards/>
        <Charts/>
        <RevenueCards stats={stats}/>
        
        </div>
  )
}

export default Dashboard