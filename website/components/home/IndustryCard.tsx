"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { useState } from "react"

interface IndustryCardProps {
  title: string
  gradient: string
  href: string
  description: string
  image?: string
}

export function IndustryCard({ title, gradient, href, description, image }: IndustryCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden border border-[#2A2A2A] hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
      {image && !imageError ? (
        <div className="relative w-full h-48">
          <Image 
            src={image} 
            alt={title} 
            fill 
            className="object-cover" 
            priority 
            onError={() => setImageError(true)}
          />
        </div>
      ) : (
        <div className={`w-full h-48 bg-gradient-to-br ${gradient}`}></div>
      )}
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-gray-400 text-base mb-6">{description}</p>
        <Link 
          href={href} 
          className="text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-2 transition-colors"
        >
          Learn More <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  )
}
