import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Target, Eye, CheckCircle2, Bot, Users, TrendingUp, Lightbulb, ArrowRight } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--color-primary)_0%,transparent_50%)] opacity-10 pointer-events-none" />

        <div className="container relative mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/20 bg-primary/5 text-primary">
              About Saksham AI
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
              Empowering SMEs with <span className="text-primary italic">Practical AI</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-pretty">
              Saksham AI is a technology-driven AI solutions company focused on empowering SMEs with practical
              artificial intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Who We Are</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Saksham AI is a technology-driven AI solutions company focused on empowering SMEs with practical
                artificial intelligence. We understand that small and mid-sized businesses don't need complex AI
                solutions—they need AI that works.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                With deep roots in the Indian business ecosystem, we specialize in making enterprise-grade AI
                accessible, affordable, and actionable for businesses that are ready to scale.
              </p>
              <Button size="lg" className="h-12 px-8 font-semibold" asChild>
                <Link href="/contact">
                  Work with us <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Bot className="w-8 h-8" />, label: "AI-First", desc: "Technology Driven" },
                  { icon: <Users className="w-8 h-8" />, label: "SME Focused", desc: "Built for Scale" },
                  { icon: <TrendingUp className="w-8 h-8" />, label: "ROI Driven", desc: "Measurable Impact" },
                  { icon: <Lightbulb className="w-8 h-8" />, label: "India Focused", desc: "Local Expertise" },
                ].map((item, idx) => (
                  <Card
                    key={idx}
                    className="bg-card border-white/5 hover:border-primary/30 transition-all duration-300 group"
                  >
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-background transition-colors text-primary">
                        {item.icon}
                      </div>
                      <h3 className="font-bold text-lg mb-1">{item.label}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start gap-6 mb-12">
              <div className="p-4 rounded-2xl bg-primary/10 shrink-0">
                <Eye className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Our Vision</h2>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  To make AI accessible, usable, and valuable for every SME in India.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/5 to-transparent border border-white/5 rounded-3xl p-10">
              <p className="text-lg leading-relaxed text-muted-foreground">
                We envision a future where no SME in India is left behind in the AI revolution. By 2030, we aim to be
                the trusted AI partner for over 10,000 SMEs, enabling them to compete with larger enterprises through
                intelligent automation, smarter customer engagement, and data-driven decision making.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-primary/10 mb-6">
                <Target className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Our Approach</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We believe in building AI solutions that solve real business problems, not just flashy tech demos.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Business-first AI",
                  desc: "We start with your business challenges and pain points, then design AI solutions that directly address them—never the other way around.",
                },
                {
                  title: "ROI-driven adoption",
                  desc: "Every solution we implement is tracked against measurable KPIs. We help you see the return on your AI investment within weeks.",
                },
                {
                  title: "Simple, scalable systems",
                  desc: "We build AI infrastructure that grows with you. Start small, scale fast, and expand as your business demands.",
                },
              ].map((item, idx) => (
                <Card
                  key={idx}
                  className="bg-card border-white/5 hover:border-primary/30 transition-all duration-300 group"
                >
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                      <h3 className="font-bold text-xl">{item.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-primary/90 backdrop-blur-sm rounded-3xl p-12 text-center text-background relative overflow-hidden shadow-2xl border border-white/10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.3)_0%,transparent_70%)] pointer-events-none" />
            <h2 className="text-3xl md:text-5xl font-bold mb-4 relative z-10 tracking-tight">
              Let's Build the Future Together
            </h2>
            <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto relative z-10">
              Ready to bring practical AI to your SME? Start with a free AI audit and discover your growth
              opportunities.
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="h-14 px-10 text-lg font-bold hover:scale-105 transition-transform"
              asChild
            >
              <Link href="/contact">Schedule Free AI Audit</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
