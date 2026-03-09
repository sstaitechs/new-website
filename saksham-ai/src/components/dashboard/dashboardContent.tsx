"use client";

import {
  Users,
  MessageSquare,
  TrendingUp,
  Activity,
  ChevronRight,
  Zap,
  Target,
  BarChart3,
  Settings,
  Calendar,
} from "lucide-react";

export default function DashboardContent() {
  const metrics = [
    {
      label: "Total Customers",
      value: "2,847",
      change: "+12.5%",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      label: "Active Conversations",
      value: "1,243",
      change: "+8.2%",
      icon: MessageSquare,
      color: "bg-green-500",
    },
    {
      label: "Avg. Response Time",
      value: "2.4m",
      change: "-15%",
      icon: Activity,
      color: "bg-purple-500",
    },
    {
      label: "Satisfaction Rate",
      value: "94.2%",
      change: "+3.1%",
      icon: TrendingUp,
      color: "bg-amber-500",
    },
  ];

  const recentLeads = [
    {
      name: "Alex Johnson",
      company: "TechCorp Inc.",
      email: "alex@techcorp.com",
      status: "Hot",
      value: "$24,500",
    },
    {
      name: "Sam Rivera",
      company: "Innovate Labs",
      email: "sam@innovatelabs.com",
      status: "Warm",
      value: "$18,200",
    },
    {
      name: "Taylor Chen",
      company: "DataStream",
      email: "taylor@datastream.com",
      status: "New",
      value: "$32,000",
    },
    {
      name: "Jordan Smith",
      company: "CloudSystems",
      email: "jordan@cloudsystems.com",
      status: "Cold",
      value: "$12,800",
    },
  ];

  return (
    <>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Welcome back, Admin 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Here’s what’s happening with your AI CRM today.
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, i) => {
          const Icon = metric.icon;
          return (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 border shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${metric.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span
                  className={`text-sm font-medium ${
                    metric.change.startsWith("+")
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {metric.change}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                {metric.value}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {metric.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Leads */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 border shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              Recent Leads
            </h2>
            <button className="flex items-center text-blue-600 text-sm font-medium">
              View all <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 border-b">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Company</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Value</th>
                </tr>
              </thead>
              <tbody>
                {recentLeads.map((lead, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="py-4">
                      <div className="font-medium">{lead.name}</div>
                      <div className="text-sm text-gray-500">{lead.email}</div>
                    </td>
                    <td className="py-4">{lead.company}</td>
                    <td className="py-4">
                      <span className="px-3 py-1 rounded-full text-xs bg-gray-100 dark:bg-gray-700">
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-4 font-medium">{lead.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          {/* AI Insights */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-6">
            <div className="flex items-center mb-4">
              <Zap className="w-6 h-6 mr-2" />
              <h2 className="text-xl font-bold">AI Insights</h2>
            </div>

            <div className="space-y-3">
              <div className="bg-white/10 rounded-xl p-4">
                <div className="flex items-center mb-1">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Performance Alert
                </div>
                <p className="text-sm text-blue-100">
                  Conversion rate up by 18% this week.
                </p>
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                <div className="flex items-center mb-1">
                  <Target className="w-4 h-4 mr-2" />
                  Opportunity Detected
                </div>
                <p className="text-sm text-blue-100">
                  5 new SaaS leads match your ICP.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border shadow-sm">
            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>

            <div className="space-y-3">
              {[
                { icon: Users, label: "Add New Lead" },
                { icon: MessageSquare, label: "Send Broadcast" },
                { icon: BarChart3, label: "Generate Report" },
                { icon: Settings, label: "Automation Setup" },
                { icon: Calendar, label: "Schedule Meeting" },
              ].map((action, i) => {
                const Icon = action.icon;
                return (
                  <button
                    key={i}
                    className="w-full flex items-center p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <Icon className="w-5 h-5 mr-3 text-blue-600" />
                    <span className="font-medium">{action.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
