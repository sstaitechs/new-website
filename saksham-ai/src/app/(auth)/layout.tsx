import { Shield, Zap, BarChart3, MessageSquare } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* LEFT BRANDING */}
      <div className="md:w-1/2 p-12 bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex flex-col justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
            <Shield />
          </div>
          <span className="text-2xl font-bold">AI CRM Pro</span>
        </div>

        <div>
          <h1 className="text-4xl font-bold mb-6">
            Intelligent Customer Relationship Management
          </h1>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Zap /> AI-powered lead scoring
            </div>
            <div className="flex items-center gap-3">
              <BarChart3 /> Real-time analytics
            </div>
            <div className="flex items-center gap-3">
              <MessageSquare /> Smart workflows
            </div>
          </div>
        </div>

        <p className="text-sm opacity-80">Trusted by 5000+ companies</p>
      </div>

      {/* RIGHT FORM */}
      <div className="md:w-1/2 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        {children}
      </div>
    </div>
  );
}
