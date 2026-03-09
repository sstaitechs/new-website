"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Bot, ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { AIChatWidget } from "@/components/ai-chat-widget"
import { MobileNav } from "@/components/mobile-nav"
import { TalkToAIButton } from "@/components/talk-to-ai-button"

const solutions = [
  { name: "AI CRM", href: "/solutions/ai-crm" },
  { name: "AI Voice & Chat Agents", href: "/solutions/voice-chat-agents" },
  { name: "AI Automation & Workflows", href: "/solutions/automation-workflows" },
  { name: "AI Consulting & Training", href: "/solutions/consulting-training" },
  { name: "AI Audit", href: "/solutions/ai-audit" },
]

const industries = [
  { name: "Retail", href: "/industries/retail" },
  { name: "Manufacturing", href: "/industries/manufacturing" },
  { name: "Health Care", href: "/industries/health-care" },
  { name: "Banking & Financial Services", href: "/industries/banking-financial" },
  { name: "Telecom", href: "/industries/telecom" },
]

export function Navbar() {
  

  const pathname = usePathname()

 
  return (
   <header className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Bot className="text-background w-5 h-5" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">Saksham AI</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-white">
          <Link href="/about" className="text-white hover:text-blue-400 transition-colors">
            About Us
          </Link>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-primary transition-colors outline-none">
              AI Solutions <ChevronDown className="w-4 h-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {solutions.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link href={item.href} className="w-full cursor-pointer">
                    {item.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu modal={false}>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-primary transition-colors outline-none">
              Industries <ChevronDown className="w-4 h-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {industries.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link href={item.href} className="w-full cursor-pointer">
                    {item.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link href="/resources" className="text-white hover:text-blue-400 transition-colors">
            Resources
          </Link>
          <Link href="/dashboard" className="text-white hover:text-blue-400 transition-colors">
            Dashboard
          </Link>
          <Link href="/contact" className="text-white hover:text-blue-400 transition-colors">
            Contact Us
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button size="sm" variant="outline" className="hidden sm:flex bg-transparent" asChild>
            <Link href="/contact">Submit Inquiries</Link>
          </Button>
          <Button size="sm" variant="default" className="hidden sm:flex" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <TalkToAIButton size="sm" className="hidden sm:flex">
            Talk to AI
          </TalkToAIButton>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}