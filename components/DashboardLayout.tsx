"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, Settings, History, LogOut, Command } from "lucide-react";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const navItems = [
        { icon: LayoutDashboard, label: "New Project", href: "/dashboard" },
        { icon: History, label: "History", href: "/dashboard/history" },
        { icon: FileText, label: "Templates", href: "/dashboard/templates" },
        { icon: Settings, label: "Settings", href: "/dashboard/settings" },
    ];

    return (
        <div className="flex h-screen bg-nexus-dark text-white overflow-hidden">
            {/* Left Sidebar */}
            <aside className="w-16 md:w-20 border-r border-white/10 flex flex-col items-center py-6 bg-black/20 backdrop-blur-xl">
                <div className="mb-8 p-2 bg-nexus-brand/20 rounded-xl">
                    <Command className="w-6 h-6 text-nexus-brand" />
                </div>

                <nav className="flex-1 flex flex-col gap-4 w-full px-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`p-3 rounded-xl flex justify-center transition-all duration-300 group relative ${isActive
                                        ? "bg-nexus-brand text-white shadow-lg shadow-nexus-brand/20"
                                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                <span className="absolute left-16 bg-nexus-dark border border-white/10 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                                    {item.label}
                                </span>
                            </Link>
                        );
                    })}
                </nav>

                <button className="mt-auto p-3 text-slate-400 hover:text-red-400 transition-colors">
                    <LogOut className="w-5 h-5" />
                </button>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col relative overflow-hidden">
                {/* Header (Optional, if needed, or just part of the page) */}

                {/* Content */}
                <div className="flex-1 overflow-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
