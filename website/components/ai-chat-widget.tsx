"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Bot, MessageSquare, X, Send, User, Zap, Loader } from "lucide-react"

type Message = {
  role: "assistant" | "user"
  content: string
}

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm the Saksham AI Assistant. How can I help you adopt AI for your business today?",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [sessionId, setSessionId] = useState("")

  useEffect(() => {
    const h = () => setIsOpen(true)
    window.addEventListener("openAIChat", h)
    return () => window.removeEventListener("openAIChat", h)
  }, [])
  useEffect(() => {
    setSessionId(`session_${Date.now()}_${Math.random().toString(36).slice(2)}`)
  }, [])

const handleSend = useCallback(async () => {
  if (!input.trim() || isLoading) return

  const userMessage = input

  setMessages((prev) => [...prev, { role: "user", content: userMessage }])
  setInput("")
  setIsLoading(true)

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 second timeout

  try {
    const params = new URLSearchParams({
      query: userMessage,
      org_id: "saksham_ai",   // same as Swagger
      session_id: sessionId,
    })

    const response = await fetch(
      `http://127.0.0.1:8000/rag/chat?${params.toString()}`,
      {
        method: "POST",
        signal: controller.signal,
      }
    )

    clearTimeout(timeoutId)

    if (!response.ok) {
      throw new Error("API error")
    }

    const data = await response.json()

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: data.answer ?? "No response from AI",
      },
    ])

    if (data.session_id) {
      setSessionId(data.session_id)
    }
  } catch (error) {
    clearTimeout(timeoutId)
    if (error.name === 'AbortError') {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "⚠️ Request timed out. Please try again.",
        },
      ])
    } else {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "⚠️ Backend error (422 / connection issue).",
        },
      ])
    }
  } finally {
    setIsLoading(false)
  }
}, [input, isLoading, sessionId])


  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <Card className="w-[360px] md:w-[420px] h-[520px] flex flex-col shadow-2xl border-primary/20 animate-in slide-in-from-bottom-5 duration-300">
          <CardHeader className="bg-primary p-4 flex flex-row items-center justify-between text-background rounded-t-xl">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <span className="font-semibold">Saksham AI Expert</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-background hover:bg-background/20"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </CardHeader>

          <CardContent className="flex-grow overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex gap-2 ${
                  m.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    m.role === "assistant"
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {m.role === "assistant" ? (
                    <Bot className="w-4 h-4" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                </div>

                <div
                  className={`p-3 rounded-2xl text-sm max-w-[80%] ${
                    m.role === "assistant"
                      ? "bg-muted"
                      : "bg-primary text-background"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary/10">
                  <Loader className="w-4 h-4 animate-spin text-primary" />
                </div>
                <div className="p-3 rounded-2xl bg-muted text-sm">
                  AI is typing<span className="animate-pulse">...</span>
                </div>
              </div>
            )}
          </CardContent>

          <CardFooter className="p-4 border-t">
            <div className="flex w-full gap-2">
              <Input
                placeholder="Ask Saksham AI..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && !isLoading && handleSend()
                }
                disabled={isLoading}
              />
              <Button size="icon" onClick={handleSend} disabled={isLoading}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardFooter>

          <div className="px-4 py-2 bg-muted/50 text-[10px] text-center flex items-center justify-center gap-1">
            <Zap className="w-3 h-3 text-primary" />
            Powered by Saksham AI Agent Engine
          </div>
        </Card>
      ) : (
        <Button
          size="lg"
          className="h-16 w-16 rounded-full shadow-2xl hover:scale-110 transition-all"
          onClick={() => setIsOpen(true)}
        >
          <MessageSquare className="w-7 h-7" />
        </Button>
      )}
    </div>
  )
}
