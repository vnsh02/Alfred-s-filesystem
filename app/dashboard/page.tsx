"use client";

import { useState } from "react";
import { JobCard } from "@/components/Dashboard/JobCard";
import { ApplicationTracker } from "@/components/Dashboard/Tracker";
import { ResumeEditor } from "@/components/Dashboard/ResumeEditor";
import { Search, LayoutDashboard, Briefcase, Settings, LogOut, Cpu } from "lucide-react";

const JOBS = [
    { title: "Senior AI Engineer", company: "Nexus Core", location: "Global / Remote", matchScore: 99 },
    { title: "Frontend Architect", company: "Stellar", location: "New York", matchScore: 94 },
    { title: "Product Scientist", company: "Astra", location: "London", matchScore: 88 },
];

export default function Dashboard() {
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [selectedJob, setSelectedJob] = useState(JOBS[0]);

    const handleTailor = (job: typeof JOBS[0]) => {
        setSelectedJob(job);
        setIsEditorOpen(true);
    };

    return (
        <div className="min-h-screen bg-nexus-dark flex">
            {/* Sidebar */}
            <aside className="w-20 md:w-64 border-r border-white/5 flex flex-col items-center md:items-stretch p-6 gap-8">
                <div className="flex items-center gap-3 px-2">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-2xl bg-nexus-brand flex items-center justify-center ring-4 ring-nexus-brand/10">
                        <Cpu className="text-white" size={20} />
                    </div>
                    <span className="hidden md:block font-black tracking-tighter text-xl">NEXUS<span className="text-nexus-brand">.AI</span></span>
                </div>

                <nav className="flex flex-col gap-2 mt-8 flex-1">
                    {[
                        { icon: LayoutDashboard, label: "Control Center", active: true },
                        { icon: Briefcase, label: "Marketplace", active: false },
                        { icon: Settings, label: "Protocols", active: false },
                    ].map((item) => (
                        <button
                            key={item.label}
                            className={`flex items-center gap-4 p-3 rounded-2xl transition-colors ${item.active ? "bg-nexus-brand/10 text-nexus-brand" : "text-white/40 hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            <item.icon size={24} />
                            <span className="hidden md:block font-bold text-xs uppercase tracking-[0.1em]">{item.label}</span>
                        </button>
                    ))}
                </nav>

                <button className="flex items-center gap-4 p-3 rounded-2xl text-white/5 hover:text-red-400 transition-colors">
                    <LogOut size={24} />
                    <span className="hidden md:block font-bold text-xs uppercase tracking-widest">Terminate</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-6 md:p-12">
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase leading-none">NEURAL <br /><span className="text-glow">CONTROL.</span></h1>
                        <p className="text-nexus-text-muted text-xs uppercase tracking-[0.4em] font-black mt-4">Authorized User: Vansh</p>
                    </div>

                    <div className="flex flex-col items-end gap-4 max-w-md w-full">
                        <div className="flex gap-4 w-full">
                            <button
                                onClick={async () => {
                                    const btn = document.getElementById('sync-btn');
                                    if (btn) btn.innerText = 'VALIDATING...';
                                    try {
                                        const res = await fetch('/api/status');
                                        const data = await res.json();
                                        if (btn) btn.innerText = 'ENV VALIDATED';
                                        setTimeout(() => { if (btn) btn.innerText = 'REVALIDATE ENV'; }, 3000);
                                    } catch (err) {
                                        if (btn) btn.innerText = 'VALIDATION FAILED';
                                        setTimeout(() => { if (btn) btn.innerText = 'REVALIDATE ENV'; }, 3000);
                                    }
                                }}
                                id="sync-btn"
                                className="bg-nexus-brand/10 border border-nexus-brand/20 hover:bg-nexus-brand/20 text-nexus-brand px-6 py-5 rounded-2xl text-[10px] font-black tracking-widest uppercase transition-all"
                            >
                                REVALIDATE ENV
                            </button>
                            <div className="relative group flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-nexus-brand transition-colors" size={20} />
                                <input
                                    type="text"
                                    placeholder="QUERY JOBS..."
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-12 pr-4 text-xs font-black tracking-widest text-white uppercase placeholder:text-white/10 focus:outline-none focus:ring-2 focus:ring-nexus-brand/50 transition-all"
                                />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Layout Grid */}
                <div className="space-y-16">
                    {/* Job Matcher Section */}
                    <section>
                        <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                            <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-white/30">Candidate Optimal Matches</h2>
                            <button className="text-[10px] uppercase tracking-widest font-black text-nexus-brand hover:text-nexus-highlight transition-colors">Expand Dataset</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {JOBS.map((job) => (
                                <JobCard
                                    key={job.title}
                                    {...job}
                                    onTailor={() => handleTailor(job)}
                                />
                            ))}
                        </div>
                    </section>

                    {/* Application Tracker */}
                    <section>
                        <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                            <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-white/30">Deployment Status</h2>
                            <button className="text-[10px] uppercase tracking-widest font-black text-nexus-brand hover:text-nexus-highlight transition-colors">Protocol Settings</button>
                        </div>
                        <ApplicationTracker />
                    </section>
                </div>
            </main>

            <ResumeEditor
                isOpen={isEditorOpen}
                onClose={() => setIsEditorOpen(false)}
                jobTitle={selectedJob.title}
            />
        </div>
    );
}
