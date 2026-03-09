"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Bot, Menu, X } from "lucide-react"

const navLinks = [
  { name: "About Us", href: "/about" },
  { name: "Resources", href: "/resources" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "Contact Us", href: "/contact" },
]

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

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
        <Menu className="w-6 h-6" />
      </Button>
      {open && (
        <>
          <div
            className="fixed inset-0 z-[60] bg-black/50 lg:hidden"
            onClick={() => setOpen(false)}
          />
          <div className="fixed top-0 right-0 z-[61] h-full w-[min(300px,85vw)] bg-background border-l border-white/10 lg:hidden p-4 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
                <Bot className="w-6 h-6 text-primary" />
                <span className="font-bold">Saksham AI</span>
              </Link>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg hover:bg-muted/50"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2 mt-2 border-t">
                <p className="px-4 py-2 text-xs text-muted-foreground uppercase">Solutions</p>
                {solutions.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 rounded-lg hover:bg-muted/50"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="pt-2 border-t">
                <p className="px-4 py-2 text-xs text-muted-foreground uppercase">Industries</p>
                {industries.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 rounded-lg hover:bg-muted/50"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="pt-4 flex flex-col gap-2">
                <Button variant="outline" asChild>
                  <Link href="/contact" onClick={() => setOpen(false)}>
                    Submit Inquiries
                  </Link>
                </Button>
                <Button
                  onClick={() => {
                    setOpen(false)
                    window.dispatchEvent(new CustomEvent("openAIChat"))
                  }}
                >
                  Talk to AI
                </Button>
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  )
}
