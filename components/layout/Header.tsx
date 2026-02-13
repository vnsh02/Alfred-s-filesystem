"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SharkLogo } from "@/components/ui/SharkLogo";
import { ArrowRight } from "lucide-react";

export function Header() {
    return (
        <nav className="border-b border-white/5 w-full flex justify-center backdrop-blur-md bg-nexus-dark/50 sticky top-0 z-50">
            <div className="flex items-center justify-between px-8 py-4 max-w-7xl w-full">
                <div className="flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-3 group">
                        <SharkLogo size={32} className="group-hover:scale-110 transition-transform" />
                        <span className="font-black tracking-tighter text-xl uppercase italic text-white">
                            Shark<span className="text-nexus-brand">yyy</span>
                        </span>
                    </Link>

                    <div className="hidden md:flex gap-6 items-center text-[10px] font-black tracking-widest text-white/40 uppercase">
                        <Link href="/about" className="hover:text-nexus-brand transition-colors">About</Link>
                        <Link href="/pricing" className="hover:text-nexus-brand transition-colors">Pricing</Link>
                        <Link href="/process" className="hover:text-nexus-brand transition-colors">Process</Link>
                        <Link href="/faq" className="hover:text-nexus-brand transition-colors">FAQ</Link>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/dashboard">
                        <Button
                            variant="primary"
                            size="sm"
                            className="px-8 h-10 rounded-full bg-nexus-brand text-nexus-dark hover:bg-white hover:text-nexus-dark transition-all duration-300 font-black tracking-widest text-[11px] shadow-[0_0_20px_rgba(97,161,152,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center gap-2"
                        >
                            DASHBOARD <ArrowRight size={14} />
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
