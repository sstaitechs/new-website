import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, ClipboardList, TrendingUp } from "lucide-react"

type SolutionKey = "ai-crm" | "voice-chat-agents" | "automation-workflows" | "consulting-training" | "ai-audit"

type Solution = {
  title: string
  shortTag: string
  plainIntro: string
  whoItHelps: string
  dayInLife: string
  outcomes: string[]
  bullets: string[]
}

const solutions: Record<SolutionKey, Solution> = {
  "ai-crm": {
    title: "AI Audit",
    shortTag: "For founders and sales teams who are tired of juggling spreadsheets, missed follow‑ups, and cold leads.",
    plainIntro:
      "Instead of manually tracking every enquiry in Excel or on WhatsApp, AI CRM quietly keeps an eye on your leads in the background. It remembers who came from where, nudges you when it is time to respond, and keeps a clean history of every conversation.",
    whoItHelps:
      "This works best for SMEs that receive regular enquiries through website forms, WhatsApp, or phone but do not yet have a full‑time sales operations team.",
    dayInLife:
      "On a normal day, new leads are picked up automatically, basic questions are answered by an AI assistant, and only the serious conversations reach you or your team. You open your dashboard and clearly see who needs a call today and which deals are moving.",
    outcomes: [
      "Fewer leads slipping through the cracks because of delayed replies.",
      "A single place to see conversation history instead of searching in multiple apps.",
      "Simple reminders so that your team follows up on time.",
    ],
    bullets: [
      "Capture leads from website forms, WhatsApp, and email into one view.",
      "Basic qualification questions handled automatically before a human steps in.",
      "Clear timeline of calls, chats, and notes for each contact.",
      "Gentle reminders for follow‑ups so important conversations do not go cold.",
      "Simple reports that show which channels are actually bringing business.",
    ],
  },
  "voice-chat-agents": {
    title: "AI Voice & Chat Agents",
    shortTag: "For teams who want someone to pick up customer queries even when the office is closed.",
    plainIntro:
      "AI voice and chat agents answer common questions, share basic information, and collect details from visitors before your human team joins the conversation.",
    whoItHelps:
      "Ideal for SMEs that receive repeated questions about pricing, availability, or basic product information on phone and chat.",
    dayInLife:
      "When a customer visits your site or dials your number at 10:30 pm, they still get a polite, helpful response instead of a missed call notification.",
    outcomes: [
      "Faster first response time for every enquiry.",
      "Less time spent answering the same simple questions again and again.",
      "Happier customers who feel heard even outside working hours.",
    ],
    bullets: [
      "Website chat widget that can answer FAQs and collect lead details.",
      "Voice agent that can greet callers, ask a few simple questions, and pass the summary to your team.",
      "Smooth hand‑off to a human when the conversation becomes detailed.",
      "Support for English and Indian languages for everyday questions.",
      "Basic conversation logs so you can review what customers are asking.",
    ],
  },
  "automation-workflows": {
    title: "AI Automation & Workflows",
    shortTag: "For teams who copy‑paste the same data between tools every single day.",
    plainIntro:
      "Automation workflows join the dots between the tools you already use – CRM, forms, email, spreadsheets – so that information moves automatically instead of through manual effort.",
    whoItHelps:
      "Best suited for SMEs where the team spends a lot of time updating sheets, forwarding emails, or preparing simple reports.",
    dayInLife:
      "New orders, tickets, or enquiries quietly appear in the right sheet or system without someone doing the data entry. Your team can focus on solving problems, not moving rows around.",
    outcomes: [
      "Less manual copy‑paste work for your team.",
      "Cleaner, more up‑to‑date data across tools.",
      "Simple processes that continue to work even when one person is on leave.",
    ],
    bullets: [
      "Connect popular tools like Google Sheets, CRMs, and email platforms.",
      "Set up rules so that new enquiries or orders automatically create records.",
      "Use AI to clean up text, extract key fields, or summarise long messages.",
      "Automatic notifications when something needs attention.",
      "Lightweight dashboards to see where items are stuck.",
    ],
  },
  "consulting-training": {
    title: "AI Consulting & Automation",
    shortTag: "For business owners who know AI is important but are unsure where to start.",
    plainIntro:
      "Consulting and training is a guided conversation, not a sales pitch. We sit with you, understand how your business actually runs today, and shortlist a few places where AI can make a visible difference.",
    whoItHelps:
      "Ideal for founders and functional leaders who want clarity on use‑cases, costs, and practical timelines before committing to any tool.",
    dayInLife:
      "Over a few structured sessions, we map your current processes, identify waste, and design a small, low‑risk pilot that your team can understand and adopt.",
    outcomes: [
      "Clear view of where AI genuinely helps and where it does not.",
      "A simple, realistic roadmap instead of a long technical document.",
      "A team that feels included and trained rather than forced to change overnight.",
    ],
    bullets: [
      "Workshops to understand your current sales, support, or operations flow.",
      "Shortlist 2–3 high‑impact use‑cases that are realistic for your size.",
      "Rough budgets and timelines so you can plan properly.",
      "Hands‑on sessions for key team members to try the tools.",
      "Follow‑up reviews once the first pilot is live.",
    ],
  },
  "ai-audit": {
    title: "AI Audit",
    shortTag: "For SMEs who want a health check of their processes, data, and systems before investing in AI.",
    plainIntro:
      "An AI audit is like a detailed but friendly inspection of how work actually flows inside your company today. We look at tools, hand‑offs, spreadsheets, and communication patterns.",
    whoItHelps:
      "Useful for owners who feel their team is busy all the time but are not sure where the real bottlenecks are.",
    dayInLife:
      "Across a few conversations and observations, we highlight where information gets delayed, duplicated, or lost – and how AI or simple automation can ease that.",
    outcomes: [
      "A clear list of 5–10 improvement ideas ranked by effort and benefit.",
      "Honest view of data quality and where it needs cleaning.",
      "Confidence that you are not spending on AI just because it is trendy.",
    ],
    bullets: [
      "Structured review of how enquiries, tasks, and approvals move today.",
      "Lightweight documentation of your current tools and data sources.",
      "Simple diagrams showing where time is currently lost.",
      "Suggestions where AI, automation, or even process changes can help.",
      "Next‑step plan that your team can start using within a few weeks.",
    ],
  },
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const key = slug as SolutionKey
  const solution = solutions[key]

  if (!solution) {
    notFound()
  }

  return (
    <div className="flex flex-col min-h-screen pt-16">
      <section className="py-20 border-b border-white/5 bg-muted/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <Badge variant="outline" className="mb-4 border-primary/20 bg-primary/5 text-primary">
            Saksham AI · Solution
          </Badge>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">{solution.title}</h1>
          <p className="text-base md:text-lg text-muted-foreground mb-6 leading-relaxed">{solution.shortTag}</p>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-4">{solution.plainIntro}</p>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground">{solution.whoItHelps}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
          <div>
            <h2 className="text-2xl font-semibold mb-3">What a normal day looks like</h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-8">{solution.dayInLife}</p>

            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              Practical outcomes you can expect
            </h3>
            <ul className="space-y-2 text-sm md:text-base text-muted-foreground">
              {solution.outcomes.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-muted/40 p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-primary" />
              What we usually set up
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Every business is slightly different, but these are the pieces we normally put in place during the first
              phase.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {solution.bullets.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="py-16 bg-muted/20 border-t border-white/5">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">Talk through this solution in plain language</h2>
          <p className="text-sm md:text-base text-muted-foreground mb-8 leading-relaxed">
            No slides, no heavy jargon. In a short call we walk you through how this would actually work for your team
            and what a realistic first month looks like.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-12 px-8 font-semibold" asChild>
              <Link href="/contact">Request a call</Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 font-semibold bg-transparent" asChild>
              <Link href="/contact">Send us your questions</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
