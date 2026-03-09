import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { BookOpen, PlayCircle, ArrowRight, TrendingUp } from "lucide-react"

export default function ResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen pt-16">
      <section className="py-24 border-b border-white/5">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/20 bg-primary/5 text-primary">
            Saksham AI Knowledge Base
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Resources & Demos</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Stay ahead with the latest AI trends, case studies, and interactive demos built specifically for Indian
            SMEs.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold italic flex items-center gap-3">
              <BookOpen className="text-primary" /> Latest Blogs
            </h2>
            <Button variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 group">
              View all blogs <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "AI Adoption Roadmap for 2025",
                category: "Strategy",
                desc: "How Indian SMEs can prioritize AI projects for maximum ROI this year.",
              },
              {
                title: "Why Voice Agents are Game Changers",
                category: "Technology",
                desc: "Comparing traditional IVR with modern generative AI voice assistants.",
              },
              {
                title: "Scaling Manufacturing with AI",
                category: "Industry",
                desc: "A case study on reducing shop-floor downtime by 35% using predictive maintenance.",
              },
            ].map((blog, idx) => (
              <Card key={idx} className="bg-card border-white/5 hover:border-primary/30 transition-all group h-full">
                <CardHeader>
                  <Badge className="w-fit mb-4 bg-primary/10 text-primary border-none">{blog.category}</Badge>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{blog.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">{blog.desc}</p>
                  <Link href="#" className="text-sm font-bold flex items-center gap-1 group/link">
                    Read article <ArrowRight className="w-3 h-3 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold italic flex items-center gap-3">
              <PlayCircle className="text-primary" /> Product Demos
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-card border-white/5 hover:border-primary/30 transition-all group overflow-hidden">
              <div className="aspect-video bg-muted flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(var(--color-primary-rgb),0.1)_0%,transparent_100%)] opacity-0 group-hover:opacity-100 transition-opacity" />
                <PlayCircle className="w-16 h-16 text-primary animate-pulse" />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-bold italic">AI Voice Agent in Action</CardTitle>
                <CardDescription>
                  Watch our voice agent handle a complex customer inquiry in Hinglish with perfect natural language
                  understanding.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Watch Demo Video</Button>
              </CardContent>
            </Card>

            <Card className="bg-card border-white/5 hover:border-primary/30 transition-all group overflow-hidden">
              <div className="aspect-video bg-muted flex items-center justify-center relative">
                <TrendingUp className="w-16 h-16 text-primary animate-bounce" />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-bold italic">Workflow Automation Demo</CardTitle>
                <CardDescription>
                  See how we automated a lead capture process across 5 different apps, saving 40 hours/week.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Watch Demo Video</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-primary to-blue-600 rounded-3xl p-12 text-center text-background shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 blur-3xl rounded-full" />
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 relative z-10 italic">Need a Custom Demo?</h2>
            <p className="text-lg md:text-xl mb-10 opacity-90 max-w-2xl mx-auto relative z-10 font-medium">
              We can build a personalized demo using your actual business data to show you exactly how Saksham AI can
              deliver ROI.
            </p>
            <Button size="lg" variant="secondary" className="h-14 px-10 text-lg font-bold relative z-10" asChild>
              <Link href="/contact">Request Personalized Demo</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
