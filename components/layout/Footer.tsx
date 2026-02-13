"use client";

import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-white/5 w-full flex justify-center mt-auto bg-nexus-dark">
            <div className="px-8 py-8 max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black uppercase tracking-widest italic text-white/40">
                        © 2026 Sharkyyy. All rights reserved.
                    </span>

                </div>

                <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/20">
                    <Link href="/process" className="hover:text-nexus-brand transition-colors">Process</Link>
                    <Link href="/faq" className="hover:text-nexus-brand transition-colors">FAQ</Link>
                    <Link href="/about" className="hover:text-nexus-brand transition-colors">About</Link>
                </div>
            </div>
        </footer>
    );
}
