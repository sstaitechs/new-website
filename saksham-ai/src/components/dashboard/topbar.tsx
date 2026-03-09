import { Shield, Bell, Search, LogOut } from "lucide-react";

export default function Topbar() {
        return (
                <nav className="fixed top-0 w-full bg-white dark:bg-gray-900 border-b px-6 py-4 flex justify-between">
                        <div className="flex items-center gap-3">
                                <Shield className="text-blue-600" />
                                <span className="font-bold">AI CRM</span>
                        </div>

                        <div className="flex items-center gap-4">
                                <Search />
                                <Bell />
                                <LogOut className="text-red-500 cursor-pointer" />
                        </div>
                </nav>
        );
}
