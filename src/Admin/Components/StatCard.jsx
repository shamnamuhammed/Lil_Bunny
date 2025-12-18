 import React from 'react'

// function StatCard() {
//   return (
//     <div
//     onClick={onClick}
//     className="bg-white p-6 rounded-xl shadow hover:scale-105 transition cursor-pointer">
//         <h4 className="text-gray-500">{title}</h4>
//         <h2 className="text-3xl font-bold">{value}</h2>
//     <p className={growth > 0 ? "text-green-500" : "text-red-500"}>
//         {growth}%</p>    
//     </div>
//   )
// }

// export default StatCard
export default function StatCard({ title, value, icon, growth, onClick }) {
  return (
    <div
      onClick={onClick}
      className="
        bg-white p-6 rounded-xl shadow
        cursor-pointer
        transition-all duration-300
        hover:scale-105 hover:shadow-xl
      "
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <h2 className="text-2xl font-bold mt-1">{value}</h2>
        </div>
        <div className="p-3 bg-gray-100 rounded-full">
          {icon}
        </div>
      </div>

      <p
        className={`mt-4 text-sm ${
          growth >= 0 ? "text-green-500" : "text-red-500"
        }`}
      >
        {growth >= 0 ? "▲" : "▼"} {Math.abs(growth)}%
      </p>
    </div>
  )
}
