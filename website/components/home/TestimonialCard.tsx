interface TestimonialCardProps {
  quote: string
  author: string
  rating?: number
}

export function TestimonialCard({ quote, author, rating = 5 }: TestimonialCardProps) {
  return (
    <div className="bg-[#1A1A1A] rounded-lg p-8 border border-[#2A2A2A] hover:border-amber-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} className="text-yellow-400 text-2xl">★</span>
        ))}
      </div>
      <p className="text-gray-300 text-base leading-relaxed mb-6 italic">"{quote}"</p>
      <p className="text-gray-400 text-sm font-medium">— {author}</p>
    </div>
  )
}
