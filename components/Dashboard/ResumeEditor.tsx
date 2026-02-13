"use client";

import { useState, useEffect } from "react";
import { X, Sparkles, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";

interface ResumeEditorProps {
    isOpen: boolean;
    onClose: () => void;
    jobTitle: string;
}

interface AIResponse {
    suggestions: string[];
    optimizedBullet: string;
    reasoning: string;
}

export function ResumeEditor({ isOpen, onClose, jobTitle }: ResumeEditorProps) {
    const [loading, setLoading] = useState(false);
    const [aiData, setAiData] = useState<AIResponse | null>(null);
    const [resumeContent, setResumeContent] = useState(`SENIOR FRONTEND DEVELOPER

Led the development of complex web applications using React, Next.js, and TypeScript.
Designed and maintained large-scale design systems with Tailwind CSS...`);

    const fetchSuggestions = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/tailor", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    resumeText: resumeContent,
                    jobTitle: jobTitle,
                    jobDescription: "Expert in high-performance React applications, Tailwind CSS, and AI-driven UI."
                }),
            });
            const data = await res.json();
            setAiData(data);
        } catch (error) {
            console.error("AI Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            fetchSuggestions();
        }
    }, [isOpen, jobTitle]);

    const handleApply = () => {
        if (aiData?.optimizedBullet) {
            setResumeContent(prev =>
                prev + "\n\n" + aiData.optimizedBullet
            );
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-nexus-dark/80 backdrop-blur-sm z-[100]"
                    />
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-2xl bg-nexus-dark border-l border-white/10 z-[101] p-8 shadow-2xl overflow-y-auto"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-3xl font-black tracking-tighter text-white uppercase">TAILOR RESUME</h2>
                                <p className="text-nexus-text-muted text-xs uppercase tracking-widest font-bold">Optimizing for {jobTitle}</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-8">
                            <div className="glass p-6 rounded-3xl relative overflow-hidden">
                                {loading && (
                                    <div className="absolute inset-0 bg-nexus-dark/60 backdrop-blur-sm flex items-center justify-center z-10">
                                        <div className="flex flex-col items-center gap-3">
                                            <Loader2 className="animate-spin text-nexus-brand" size={32} />
                                            <p className="text-xs font-black uppercase tracking-widest text-white/50">Groq AI is thinking...</p>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-center gap-2 mb-4">
                                    <Sparkles size={18} className="text-nexus-highlight" />
                                    <span className="text-xs uppercase tracking-widest font-black text-nexus-highlight">AI SUGGESTIONS</span>
                                </div>
                                <div className="space-y-4">
                                    {aiData ? (
                                        <>
                                            <div className="p-4 rounded-2xl bg-nexus-highlight/5 border border-nexus-highlight/20">
                                                <p className="text-xs text-white/60 mb-2 uppercase tracking-tight">Keywords to add</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {aiData.suggestions.map(s => (
                                                        <span key={s} className="px-2 py-1 bg-nexus-brand/20 text-nexus-highlight rounded-lg text-xs font-bold uppercase">{s}</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="p-4 rounded-2xl bg-nexus-highlight/5 border border-nexus-highlight/20">
                                                <p className="text-xs text-white/60 mb-2 uppercase tracking-tight">Optimized Bullet</p>
                                                <p className="text-sm text-white">{aiData.optimizedBullet}</p>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="py-8 text-center text-white/20 text-xs uppercase tracking-widest font-black">
                                            No suggestions yet
                                        </div>
                                    )}
                                </div>
                                <Button
                                    className="w-full mt-6"
                                    variant="primary"
                                    onClick={handleApply}
                                    disabled={!aiData}
                                >
                                    <Check size={18} className="mr-2" />
                                    Apply Optimized Bullet
                                </Button>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] uppercase tracking-[0.3em] font-black text-white/30">Resume Content</label>
                                <div
                                    className="glass p-6 rounded-3xl min-h-[400px] font-mono text-sm text-white/80 leading-relaxed outline-none focus:ring-1 focus:ring-nexus-brand border-white/5 whitespace-pre-wrap"
                                    contentEditable
                                    onBlur={(e) => setResumeContent(e.currentTarget.textContent || "")}
                                    suppressContentEditableWarning
                                >
                                    {resumeContent}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
