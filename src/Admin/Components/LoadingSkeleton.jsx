import React from 'react'

export const LoadingSkeleton = () => {
  return (
   <div className="space-y-3">
      {[...Array(rows)].map((_, i) => (
        <div
          key={i}
          className="h-10 bg-gray-200 rounded animate-pulse"
        />
      ))}
    </div>
  )
}
