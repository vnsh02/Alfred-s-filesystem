"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";

export default function PricingPage() {
    const tiers = [
        {
            name: "Starter",
            price: "$0",
            period: "/month",
            description: "Perfect for passive job seekers.",
            features: ["5 AI Resume Tailors", "Basic ATS Check", "PDF Export", "Single Profile"],
            cta: "Start Free",
            variant: "secondary" as const,
        },
        {
            name: "Pro",
            price: "$19",
            period: "/month",
            description: "For serious applicants who want results.",
            features: ["Unlimited AI Tailoring", "Advanced Keyword Optimization", "Cover Letter Generation", "Priority Support", "Multiple Profiles"],
            cta: "Go Pro",
            variant: "primary" as const,
            popular: true,
        },
        {
            name: "Agency",
            price: "$49",
            period: "/month",
            description: "Tools for career coaches and agencies.",
            features: ["Bulk Processing", "White-label Reports", "API Access", "Client Management Dashboard", "Dedicated Account Manager"],
            cta: "Contact Sales",
            variant: "secondary" as const,
        },
    ];

    return (
        <div className="min-h-screen bg-nexus-dark text-white flex flex-col font-sans">
            <Header />

            <main className="flex-1 flex flex-col items-center relative overflow-hidden px-6 py-24">

                <div className="text-center mb-20 z-10 space-y-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter text-white"
                    >
                        Invest in <br /> <span className="text-nexus-brand text-glow">Your Career Capital.</span>
                    </motion.h1>
                    <p className="text-white/40 uppercase tracking-widest text-sm font-bold max-w-lg mx-auto leading-relaxed">
                        Costs less than a single hour of career coaching. <br />Delivers infinite returns.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl w-full z-10 px-4">
                    {tiers.map((tier, index) => (
                        <motion.div
                            key={tier.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative p-8 rounded-[2rem] border transition-all duration-300 ${tier.popular ? 'border-nexus-brand/50 bg-nexus-brand/5 hover:border-nexus-brand hover:shadow-[0_0_40px_rgba(97,161,152,0.15)]' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]'}`}
                        >
                            {tier.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-nexus-brand text-nexus-dark px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-nexus-brand/20">
                                    Recommended
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-xl font-black uppercase italic text-white/90">{tier.name}</h3>
                                <div className="flex items-baseline gap-1 mt-4">
                                    <span className="text-5xl font-black tracking-tighter text-white">{tier.price}</span>
                                    <span className="text-white/40 text-sm font-bold uppercase">{tier.period}</span>
                                </div>
                                <p className="mt-4 text-sm text-white/50 font-medium leading-relaxed">{tier.description}</p>
                            </div>

                            <div className="flex-1 space-y-4 mb-10">
                                {tier.features.map((feature) => (
                                    <div key={feature} className="flex items-center gap-3 text-sm font-bold text-white/70">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${tier.popular ? 'bg-nexus-brand/20 text-nexus-brand' : 'bg-white/10 text-white/50'}`}>
                                            <Check size={10} strokeWidth={3} />
                                        </div>
                                        {feature}
                                    </div>
                                ))}
                            </div>

                            <Button
                                variant={tier.variant}
                                className={`w-full uppercase tracking-widest font-black text-xs py-7 rounded-2xl ${tier.popular ? 'bg-nexus-brand text-nexus-dark hover:bg-white hover:text-nexus-dark shadow-lg shadow-nexus-brand/20' : 'bg-white/10 border border-white/5 hover:bg-white/20'}`}
                            >
                                {tier.cta}
                            </Button>
                        </motion.div>
                    ))}
                </div>

                {/* Background Decor */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-nexus-brand/5 blur-[150px] rounded-full pointer-events-none mix-blend-screen" />
            </main>

            <Footer />
        </div>
    );
}
