"use client"

import type React from "react"

import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, MessageSquare, Bot } from "lucide-react"
import { contactConfig } from "@/config/contact"
import { TalkToAIButton } from "@/components/talk-to-ai-button"
import ContactForm from "@/components/form/ContactForm"

export default function ContactPage() {

  return (
    <div className="flex flex-col min-h-screen pt-16">
      <section className="py-24 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        <div className="container relative mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/20 bg-primary/5 text-primary">
              Connect with Saksham AI
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Let's AI-Empower your Business</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Have questions or ready to start your AI audit? Our experts (and our AI) are ready to assist you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-bold mb-8 italic">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Email Us</h4>
                      <p className="text-muted-foreground">{contactConfig.email}</p>
                      <p className="text-xs text-primary mt-1">Average response time: 2 hours</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Call Us</h4>
                      <p className="text-muted-foreground">{contactConfig.phone}</p>
                      <p className="text-xs text-primary mt-1">{contactConfig.hours}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Visit Us</h4>
                      <p className="text-muted-foreground">{contactConfig.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-muted/30 border border-white/5">
                <div className="flex items-center gap-3 mb-4">
                  <Bot className="text-primary w-6 h-6" />
                  <h3 className="text-xl font-bold">Try our AI Assistant</h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Want instant answers about our pricing or integration capabilities? Our AI Assistant is available
                  24/7.
                </p>
                <TalkToAIButton variant="outline" className="w-full bg-transparent border-primary/20 hover:bg-primary/10">
                  <MessageSquare className="mr-2 w-4 h-4" /> Start AI Chat
                </TalkToAIButton>
              </div>
            </div>

            {/* Multi-Step Form */}
            <ContactForm />

          </div>
        </div>
      </section>

      <style jsx>{`
        .field-container {
          margin-bottom: 18px;
        }

        .field-container label {
          display: block;
          font-weight: 600;
          margin-bottom: 8px;
          font-size: 14px;
        }

        .buttons {
          display: flex;
          gap: 12px;
          justify-content: space-between;
          margin-top: 24px;
        }

        .btn {
          padding: 12px 24px;
          font-size: 15px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
          font-weight: 600;
        }

       .buttons {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
}

.btn {
  padding: 12px 24px;
  font-size: 15px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 600;
}

.btn.next,
.btn.submit-btn {
  background: #6366f1;
  color: white;
}

.btn.next:hover,
.btn.submit-btn:hover {
  background: #4f46e5;
  transform: translateY(-2px);
}

.btn.prev {
  background: #f3f4f6;
  color: #374151;
}

.btn.prev:hover {
  background: #e5e7eb;
}

        .btn.next:hover {
          background: #4f46e5;
          transform: translateY(-2px);
        }

        .btn.prev {
          background: #f3f4f6;
          color: #374151;
        }

        .btn.prev:hover {
          background: #e5e7eb;
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  )
}
