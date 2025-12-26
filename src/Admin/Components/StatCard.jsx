 import React from 'react'

export default function StatCard({ 
  title, value, icon, growth, onClick,className = "",
 }) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-white p-6 rounded-xl shadow
        cursor-pointer
        transition-all duration-300
        hover:scale-105 hover:shadow-xl
        ${className}
      `}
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
