import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Store,
  Factory,
  Heart,
  Landmark,
  Radio,
  CheckCircle2,
  ArrowRight,
  ClipboardList,
  TrendingUp,
} from "lucide-react"
import { industryData } from "@/data/industries"

const icons: Record<string, React.ReactNode> = {
  retail: <Store className="w-12 h-12" />,
  manufacturing: <Factory className="w-12 h-12" />,
  "health-care": <Heart className="w-12 h-12" />,
  "banking-financial": <Landmark className="w-12 h-12" />,
  telecom: <Radio className="w-12 h-12" />,
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const industry = industryData[slug as keyof typeof industryData]
  if (!industry) notFound()

  return (
    <div className="flex flex-col min-h-screen pt-16">
      <section className="relative py-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,var(--color-primary)_0%,transparent_50%)] opacity-10 pointer-events-none" />
        <div className="container relative mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-2/3">
              <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/20 bg-primary/5 text-primary">
                Saksham AI Industries
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">{industry.title}</h1>
              <p className="text-xl md:text-2xl text-primary font-medium mb-6 italic">{industry.subtitle}</p>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mb-8">{industry.description}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-12 px-8 font-semibold" asChild>
                  <Link href="/contact">Book Free Consultation</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 font-semibold bg-transparent" asChild>
                  <Link href="/contact">Inquire</Link>
                </Button>
              </div>
            </div>
            <div className="lg:w-1/3 flex justify-center">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-3xl bg-primary/10 flex items-center justify-center text-primary">
                {icons[slug]}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <ClipboardList className="text-primary" /> Key Features
              </h2>
              <div className="grid gap-4">
                {industry.features.map((f, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border border-white/5 hover:border-primary/30"
                  >
                    <CheckCircle2 className="text-primary shrink-0" />
                    <span className="font-medium">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <TrendingUp className="text-primary" /> Business Impact
              </h2>
              <div className="p-8 rounded-2xl bg-primary text-background font-medium text-xl">
                &quot;{industry.benefits}&quot;
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-background mb-8">
            Interested in {industry.title}?
          </h2>
          <Button size="lg" variant="secondary" className="h-14 px-10 text-lg font-bold" asChild>
            <Link href="/contact">Request a Demo</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
