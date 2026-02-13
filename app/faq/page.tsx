"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChevronDown } from "lucide-react";

export default function FAQPage() {
    return (
        <div className="min-h-screen bg-nexus-dark text-white flex flex-col font-sans">
            <Header />

            <main className="flex-1 flex flex-col items-center px-6 py-24 relative overflow-hidden">
                <div className="max-w-3xl w-full z-10 space-y-16">

                    <div className="text-center space-y-4">
                        <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-[10px] font-mono uppercase tracking-widest">
                            Knowledge Base
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-white">
                            Declassified <span className="text-nexus-brand text-glow">Intel</span>
                        </h1>
                    </div>

                    <div className="space-y-4">
                        <FAQItem
                            q="Is using an AI agent considered cheating?"
                            a="Is using a calculator cheating at math? Employers use AI to filter you out. Sharkky uses AI to get you in. We simply level the playing field."
                        />
                        <FAQItem
                            q="How does the 'Auto-Apply' feature work?"
                            a="Once you deploy Sharkky, it navigates job boards (LinkedIn, Indeed, etc.) using a headless browser. It fills out forms, uploads your tailored resume, and answers screening questions based on your profile data."
                        />
                        <FAQItem
                            q="Will the resume pass ATS?"
                            a="Sharkky was trained on the exact algorithms used by major ATS providers (Greenhouse, Lever, Workday). It knows exactly how to format and phrase your experience to score in the top 1%."
                        />
                        <FAQItem
                            q="Is my data secure?"
                            a="Your data is processed ephemerally in strict isolation. We do not sell user data. Once the session is complete, sensitive artifacts are purged."
                        />
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
}

function FAQItem({ q, a }: { q: string, a: string }) {
    return (
        <details className="group p-6 rounded-2xl bg-white/[0.02] border border-white/5 open:bg-white/[0.04] transition-colors cursor-pointer">
            <summary className="flex items-center justify-between font-bold text-lg uppercase tracking-tight list-none">
                {q}
                <ChevronDown size={20} className="text-white/30 group-open:rotate-180 transition-transform" />
            </summary>
            <div className="mt-4 text-white/50 leading-relaxed text-sm font-medium">
                {a}
            </div>
        </details>
    );
}
