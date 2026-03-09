import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { TalkToAIButton } from "@/components/talk-to-ai-button"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { ServiceCard } from "@/components/home/ServiceCard"
import { DemoCard } from "@/components/home/DemoCard"
import { IndustryCard } from "@/components/home/IndustryCard"
import { FeatureCard } from "@/components/home/FeatureCard"
import { TestimonialCard } from "@/components/home/TestimonialCard"
import { services } from "@/data/services"
import { demoCards } from "@/data/demos"
import { industries } from "@/data/industries"
import { features } from "@/data/features"
import { testimonials } from "@/data/testimonials"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
       <section className="relative overflow-hidden py-32 md:py-40">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/industries/Background.jpg"
              alt="Background"
              fill
              className="object-cover"
              priority
            />
            {/* <div className="absolute inset-0 bg-black/50"></div> */}
          </div>

          {/* Background decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-20 pointer-events-none z-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,var(--color-primary)_0%,transparent_70%)]" />
          </div>

          <div className="container relative mx-auto px-4 text-center z-10">
            <Badge variant="outline" className="mb-6 px-4 py-1 border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                India&apos;s SME AI Partner
              </span>
            </Badge>

            <h1 className="text-4xl md:text-7xl font-bold tracking-tight mb-6 text-white text-balance max-w-4xl mx-auto">
              Practical AI Solutions 
              for Growing Businesses​ 
{/* <br className="hidden md:block" /> Built for{" "}
              <span className="text-primary">SMEs</span> */}
            </h1>

            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
             Saksham AI helps SMEs adopt, implement, and scale AI through consulting, automation, training, and AI-powered platforms that deliver real business impact.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* <TalkToAIButton size="lg" className="h-12 px-8 font-semibold w-full sm:w-auto">
                Talk to Our AI Assistant
              </TalkToAIButton> */}
            <Button
  size="lg"
  className="h-12 px-8 font-semibold rounded-full bg-white text-black hover:bg-gray-200 transition-all duration-300 shadow-lg"
  asChild
>
  <Link href="/contact">Get Started</Link>
</Button>
            </div>

            <div className="mt-8">
              {/* <Link
                href="/contact"
                className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center justify-center gap-1 mx-auto"

              >
                Get Start <ArrowRight className="w-3 h-3" />
              </Link> */}
              
            </div>
          </div>
        </section>

        {/* AI Services Overview Section */}
       <section className="pt-24 pb-20" style={{ backgroundColor: '#0A0A0A' }}>
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-white"> AI Services Overview</h2>
              <p className="text-lg text-gray-400">Comprehensive solutions to accelerate your AI journey from assessment to execution</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* AI Automation Demo Section */}
        <section className="pt-24 pb-20" style={{ backgroundColor: '#0A0A0A' }}>
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-4xl font-bold mb-4 text-white">Featured AI Solutions</h2>
              <p className="text-lg text-gray-400">Explore our flagship AI products and automation capabilities</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {demoCards.map((card) => (
                <DemoCard key={card.title} {...card} />
              ))}
            </div>
          </div>
        </section>
        

      
 {/* Industry Use Cases Section */}
       <section className="pt-24 pb-20" style={{ backgroundColor: '#0A0A0A' }}>
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Industry Use Cases</h2>
              <p className="text-lg text-gray-400 text-center mb-16 max-w-3xl mx-auto">Sector-specific AI strategies tailored for your industry's unique challenges and opportunities</p>
              
              {/* Grid of industries */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {industries.map((industry) => (
                  <IndustryCard key={industry.title} {...industry} />
                ))}
              </div>
            </div>
          </div>
        </section>




        {/* Why Saksham AI Section */}
        <section className="pt-24 pb-20" style={{ backgroundColor: '#0A0A0A' }}>
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Why Saksham AI (Experience + AI focus)​</h2>
              <p className="text-lg text-gray-400 text-center mb-16 max-w-3xl mx-auto">Deep expertise, proven delivery, and genuine commitment to your AI success</p>
              
              {/* Grid of features */}
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                {features.map((feature) => (
                  <FeatureCard key={feature.title} {...feature} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Promotions Section */}
       <section className="pt-24 pb-20" style={{ backgroundColor: '#0A0A0A' }}>
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Limited-Time Offers</h2>
              <p className="text-lg text-gray-400 text-center mb-16 max-w-3xl mx-auto">Special promotions to help you accelerate your AI transformation journey</p>
              
              {/* Grid of 3 promotion cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {/* Promotion 1 */}
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 relative overflow-hidden group">
                  {/* <div className="absolute top-0 right-0 bg-yellow-400 text-blue-900 px-4 py-2 rounded-bl-lg font-bold text-sm">SAVE 25%</div> */}
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-4">Free AI Audit + Consulting</h3>
                    <p className="text-blue-100 mb-6">Get a comprehensive AI readiness assessment with an initial consulting session included when you book an enterprise package.</p>
                    <Link href="/contact" className="inline-block bg-card text-primary font-semibold px-6 py-2 rounded-lg hover:bg-muted transition-colors">
                      Claim Offer
                    </Link>
                  </div>
                </div>

                {/* Promotion 2 */}
                <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-8 relative overflow-hidden group">
                  {/* <div className="absolute top-0 right-0 bg-yellow-400 text-purple-900 px-4 py-2 rounded-bl-lg font-bold text-sm">NEW</div> */}
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-4">Free AI Workshop</h3>
                    <p className="text-purple-100 mb-6">Complimentary workshop on AI fundamentals, industry applications, and strategy combined with any training package purchase.</p>
                    <Link href="/contact" className="inline-block bg-card text-primary font-semibold px-6 py-2 rounded-lg hover:bg-muted transition-colors">
                      Claim Offer
                    </Link>
                  </div>
                </div>

                {/* Promotion 3 */}
                <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-8 relative overflow-hidden group">
                  {/* <div className="absolute top-0 right-0 bg-yellow-400 text-green-900 px-4 py-2 rounded-bl-lg font-bold text-sm">BETA</div> */}
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-4">Assisted AI Pilot Program</h3>
                    <p className="text-green-100 mb-6">Launch your AI solution with expert guidance on a 30-day pilot program. Pay only for implementation with strategy included.</p>
                    <Link href="/contact" className="inline-block bg-card text-primary font-semibold px-6 py-2 rounded-lg hover:bg-muted transition-colors">
                      Claim Offer
                    </Link>
                  </div>
                </div>
              </div>

              {/* View All Offers Button - centered */}
              <div className="flex items-center justify-center">
                <Link
                  href="/offers"
                  className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 rounded-full text-lg transition-colors duration-300"
                >
                  View All Offers
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* What We Do Section */}
        <section className="py-20 bg-gradient-to-b from-gray-900 to-[#0A0A0A]">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              {/* Header */}
              <h2 className="text-4xl font-bold text-white mb-4">What we Do :- ​</h2>
              <p className="text-lg text-gray-400 mb-12">A structured approach to delivering real business value through AI</p>
              
              {/* List of items with checkmarks */}
              <div className="space-y-6">
                {/* Item 1 */}
                <div className="bg-[#1A1A1A] rounded-lg p-6 border border-[#2A2A2A] hover:border-blue-500/50 transition-all duration-300 flex items-start gap-4">
                  <div className="text-green-400 text-2xl flex-shrink-0 mt-1">✓</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">We help businesses move from AI curiosity to AI execution.​</h3>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="bg-[#1A1A1A] rounded-lg p-6 border border-[#2A2A2A] hover:border-blue-500/50 transition-all duration-300 flex items-start gap-4">
                  <div className="text-green-400 text-2xl flex-shrink-0 mt-1">✓</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Identify high-impact AI opportunities​</h3>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="bg-[#1A1A1A] rounded-lg p-6 border border-[#2A2A2A] hover:border-blue-500/50 transition-all duration-300 flex items-start gap-4">
                  <div className="text-green-400 text-2xl flex-shrink-0 mt-1">✓</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Build and Deploy AI Solutions</h3>
                  </div>
                </div>

                {/* Item 4 */}
                <div className="bg-[#1A1A1A] rounded-lg p-6 border border-[#2A2A2A] hover:border-blue-500/50 transition-all duration-300 flex items-start gap-4">
                  <div className="text-green-400 text-2xl flex-shrink-0 mt-1">✓</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">Operate and Scale AI Systems Responsibly</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
       <section className="pt-24 pb-20" style={{ backgroundColor: '#0A0A0A' }}>
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <h2 className="text-4xl font-bold text-white mb-4 text-center">Testimonials (retain existing credibility)​</h2>
              <p className="text-lg text-gray-400 text-center mb-16 max-w-3xl mx-auto">Real feedback from businesses we've helped transform with AI</p>
              
              {/* Grid of testimonials */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((testimonial, idx) => (
                  <TestimonialCard key={idx} {...testimonial} />
                ))}
              </div>
            </div>  
          </div>
        </section>

        {/* CTA Section */}
    <section className="pt-24 pb-20" style={{ backgroundColor: '#0A0A0A' }}>
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="bg-card rounded-3xl p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-lg">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-card-foreground mb-4">
                    Ready to Transform Your Business with AI?
                  </h2>
                  <p className="text-muted-foreground text-lg mb-6">
                    Connect with our AI experts for a free consultation and discover how you can accelerate your digital transformation.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href="/contact"
                      className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center"
                    >
                      Schedule Consultation
                    </Link>
                    <TalkToAIButton className="flex-shrink-0">
                      Chat with AI Assistant
                    </TalkToAIButton>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}