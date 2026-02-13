"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-nexus-dark text-white flex flex-col font-sans selection:bg-nexus-brand selection:text-white">
            <Header />

            <main className="flex-1 flex flex-col items-center justify-center relative overflow-hidden px-6 py-24">
                <div className="max-w-5xl w-full mx-auto z-10 space-y-32">

                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center space-y-8"
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full bg-nexus-brand/10 border border-nexus-brand/20 text-nexus-brand text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                            Manifesto v1.0
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic leading-[0.85] text-white">
                            The Job Market is <span className="text-white/20 line-through decoration-nexus-brand/50 decoration-4">Broken</span>. <br />
                            <span className="text-nexus-brand text-glow">We automate the fix.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/50 font-medium max-w-3xl mx-auto leading-relaxed">
                            Traditional applying is a losing game. You spend hours tailoring resumes for 1% response rates.
                            Sharkky flips the script by automating the entire pipeline—from discovery to submission.
                        </p>
                    </motion.div>

                    {/* Mission Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <h2 className="text-4xl font-black uppercase tracking-tight italic">
                                Why We Built <span className="text-nexus-brand">Sharkky</span>
                            </h2>
                            <div className="space-y-6 text-white/60 leading-loose">
                                <p>
                                    Hiring has become an algorithmic battleground. ATS systems reject qualified candidates before a human ever sees them.
                                </p>
                                <p>
                                    To win against machines, you need a machine.
                                </p>
                                <p>
                                    Sharkky is that machine. It doesn't get tired. It doesn't get discouraged. It just executes. It ensures your resume parses perfectly every single time, giving you the unfair advantage you deserve.
                                </p>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-1 gap-6">
                            {[
                                { title: "Hyper-Targeting", desc: "Scans thousands of listings to find the few that actually match your skills." },
                                { title: "Perfect Parsing", desc: "Formats your data so ATS parsers read it exactly how you want them to." },
                                { title: "Volume + Quality", desc: "Applies to more jobs with better materials than a human ever could." }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-nexus-brand/30 transition-colors group"
                                >
                                    <h3 className="text-lg font-black uppercase tracking-wide text-white group-hover:text-nexus-brand transition-colors mb-2">{item.title}</h3>
                                    <p className="text-sm text-white/40">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Background Ambient */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[10%] right-[20%] w-[800px] h-[800px] bg-nexus-brand/5 blur-[150px] rounded-full mix-blend-screen opacity-50" />
                </div>
            </main>

            <Footer />
        </div>
    );
}
