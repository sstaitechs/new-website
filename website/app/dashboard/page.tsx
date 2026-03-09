import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Users,
  TrendingUp,
  DollarSign,
  Activity,
  MessageSquare,
  Calendar,
  BarChart3,
  Settings,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

// This is the main dashboard component that shows an overview of business metrics
// I structured it with different sections to make it easy to scan and understand
export default function Dashboard() {
  // These are the key metrics we want to display at the top
  // In a real app, we'd fetch this data from our backend API
  const businessMetrics = [
    {
      title: "Total Customers",
      value: "2,543",
      change: "+12%",
      icon: Users,
      trend: "up",
      color: "text-blue-600",
      bgColor: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: "Revenue",
      value: "₹ 45,231",
      change: "+8%",
      icon: DollarSign,
      trend: "up",
      color: "text-green-600",
      bgColor: "bg-green-50 dark:bg-green-950",
    },
    {
      title: "Active Deals",
      value: "127",
      change: "-3%",
      icon: TrendingUp,
      trend: "down",
      color: "text-orange-600",
      bgColor: "bg-orange-50 dark:bg-orange-950",
    },
    {
      title: "Support Tickets",
      value: "89",
      change: "+5%",
      icon: MessageSquare,
      trend: "up",
      color: "text-purple-600",
      bgColor: "bg-purple-50 dark:bg-purple-950",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header section - welcoming the user and setting the context */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-600 dark:from-slate-100 dark:to-slate-400 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Welcome back! Here's an overview of your business metrics and activities.
          </p>
        </div>

        {/* Key metrics cards - these are the most important numbers at a glance */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {businessMetrics.map((metric, index) => {
            const Icon = metric.icon
            const TrendIcon = metric.trend === "up" ? ArrowUpRight : ArrowDownRight
            return (
              <Card key={index} className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className={`absolute top-0 right-0 w-20 h-20 ${metric.bgColor} rounded-bl-full opacity-20`} />
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {metric.title}
                  </CardTitle>
                  <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                    <Icon className={`h-5 w-5 ${metric.color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold mb-2">{metric.value}</div>
                  <div className="flex items-center gap-1">
                    <TrendIcon className={`h-4 w-4 ${metric.trend === "up" ? "text-green-500" : "text-red-500"}`} />
                    <Badge
                      variant={metric.trend === "up" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {metric.change} from last month
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Placeholder for additional content */}
        <div className="grid gap-6 lg:grid-cols-3 mb-8">
          {/* Recent activities - showing what's been happening lately */}
          <Card className="lg:col-span-2 shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                <Activity className="h-5 w-5 text-blue-600" />
                Recent Activities
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <div>
                      <p className="font-medium text-slate-900 dark:text-slate-100">New customer signed up</p>
                      <p className="text-sm text-muted-foreground">Acme Corp</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                    <Badge variant="outline" className="text-xs">signup</Badge>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-blue-500" />
                    <div>
                      <p className="font-medium text-slate-900 dark:text-slate-100">Deal closed</p>
                      <p className="text-sm text-muted-foreground">TechStart Inc</p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-2">
                    <p className="text-sm text-muted-foreground">4 hours ago</p>
                    <Badge variant="outline" className="text-xs">deal</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick actions - shortcuts to common tasks */}
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                <Settings className="h-5 w-5 text-green-600" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                <Button className="w-full justify-start hover:scale-105 transition-transform duration-200 shadow-sm" variant="outline">
                  <Users className="mr-3 h-4 w-4 text-blue-600" />
                  Add New Customer
                </Button>
                <Button className="w-full justify-start hover:scale-105 transition-transform duration-200 shadow-sm" variant="outline">
                  <Calendar className="mr-3 h-4 w-4 text-green-600" />
                  Schedule Meeting
                </Button>
                <Button className="w-full justify-start hover:scale-105 transition-transform duration-200 shadow-sm" variant="outline">
                  <BarChart3 className="mr-3 h-4 w-4 text-purple-600" />
                  View Reports
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8 shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950 dark:to-blue-950 rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
              <BarChart3 className="h-5 w-5 text-indigo-600" />
              Performance Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="h-64 flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-lg">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-500 dark:text-slate-400">Chart visualization would go here</p>
                <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                  Integrate with a charting library like Chart.js or Recharts for data visualization
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
