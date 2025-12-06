'use client'

import { ReactNode } from 'react'

interface CardProps {
  title: string
  description: string
  icon?: ReactNode
  delay?: number
}

export default function Card({ title, description, icon, delay = 0 }: CardProps) {
  return (
    <div
      className="bg-white rounded-2xl border border-gray-200 p-6 transition-all duration-300 hover:border-gray-300 animate-slide-up"
      style={{ animationDelay: `${delay}s` }}
    >
      {icon && (
        <div className="mb-4 text-4xl text-gray-700">{icon}</div>
      )}
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  )
}

