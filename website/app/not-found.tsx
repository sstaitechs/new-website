import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bot, Home, Search } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 pt-16">
      <div className="max-w-xl text-center space-y-8">
        <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
          Page not found
        </Badge>

        <div className="flex flex-col items-center gap-4">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <Bot className="h-8 w-8 text-primary" />
            <span className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-semibold text-background">
              404
            </span>
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">We couldn&apos;t find that page</h1>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              The link you opened might be old, or the page may have moved. You can go back to the homepage or explore
              our solutions below.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Button asChild className="w-full sm:w-auto">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Back to homepage
            </Link>
          </Button>
          <Button variant="outline" asChild className="w-full bg-transparent sm:w-auto">
            <Link href="/solutions">
              <Search className="mr-2 h-4 w-4" />
              Browse our solutions
            </Link>
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          Looking for something specific? You can also{" "}
          <Link href="/contact" className="underline underline-offset-4 hover:text-primary">
            contact us
          </Link>{" "}
          and we&apos;ll point you in the right direction.
        </p>
      </div>
    </div>
  )
}

