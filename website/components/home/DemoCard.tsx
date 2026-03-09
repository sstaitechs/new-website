import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface DemoCardProps {
  icon: string
  title: string
  description: string
  href: string
  color: "blue" | "amber" | "purple"
}

const colorStyles = {
  blue: {
    gradient: "from-blue-900/40 to-blue-950/60",
    border: "border-blue-500/30 hover:border-blue-400/50",
    text: "text-blue-300 hover:text-blue-200"
  },
  amber: {
    gradient: "from-amber-900/40 to-amber-950/60",
    border: "border-amber-500/30 hover:border-amber-400/50",
    text: "text-amber-300 hover:text-amber-200"
  },
  purple: {
    gradient: "from-purple-900/40 to-purple-950/60",
    border: "border-purple-500/30 hover:border-purple-400/50",
    text: "text-purple-300 hover:text-purple-200"
  }
}

export function DemoCard({ icon, title, description, href, color }: DemoCardProps) {
  const styles = colorStyles[color]
  
  return (
    <div className={`bg-gradient-to-br ${styles.gradient} rounded-2xl p-8 border ${styles.border} transition-all duration-300 hover:shadow-lg hover:shadow-${color}-500/10`}>
      <div className={`w-12 h-12 rounded-lg bg-${color}-500/20 flex items-center justify-center mb-4 text-${color}-400 text-2xl`}>
        {icon}
      </div>
      <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-gray-300 text-base leading-relaxed mb-6">{description}</p>
      <Link 
        href={href} 
        className={`${styles.text} font-medium inline-flex items-center gap-2 transition-colors`}
      >
        Learn More <span className="text-xl">→</span>
      </Link>
    </div>
  )
}
