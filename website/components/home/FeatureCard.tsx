interface FeatureCardProps {
  number: string
  title: string
  description: string
  gradient: string
  icon?: string
}

export function FeatureCard({ number, title, description, gradient, icon }: FeatureCardProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center mb-6`}>
        {icon ? (
          <span className="text-3xl">{icon}</span>
        ) : (
          <span className="text-4xl font-bold text-white">{number}</span>
        )}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  )
}
