import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface ServiceCardProps {
  icon: string
  title: string
  description: string
  href: string
}

export function ServiceCard({ icon, title, description, href }: ServiceCardProps) {
  return (
    <div className="bg-[#1A1A1A] rounded-2xl p-8 border border-[#2A2A2A] hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
      <div className="w-16 h-16 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 text-3xl">
        {icon}
      </div>
      <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-gray-400 text-base leading-relaxed mb-6">{description}</p>
      <Link 
        href={href} 
        className="text-blue-400 hover:text-blue-300 font-medium inline-flex items-center gap-2 transition-colors"
      >
        Learn More <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  )
}
