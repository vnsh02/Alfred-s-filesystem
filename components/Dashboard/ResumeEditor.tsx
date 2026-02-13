"use client";

import { useState, useEffect } from "react";
import { X, Sparkles, Check, Loader2, FileCode, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";

interface ResumeEditorProps {
    isOpen: boolean;
    onClose: () => void;
    jobTitle: string;
    jobDescription?: string;
}

interface AIResponse {
    suggestions: string[];
    optimizedBullet: string;
    reasoning: string;
}

export function ResumeEditor({ isOpen, onClose, jobTitle, jobDescription }: ResumeEditorProps) {
    const [loading, setLoading] = useState(false);
    const [generatingLatex, setGeneratingLatex] = useState(false);
    const [aiData, setAiData] = useState<AIResponse | null>(null);
    const [latexCode, setLatexCode] = useState<string | null>(null);
    const [resumeContent, setResumeContent] = useState("");

    useEffect(() => {
        const stored = localStorage.getItem("resumeText");
        if (stored) {
            setResumeContent(stored);
        }
    }, [isOpen]);

    const fetchSuggestions = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/tailor", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    resumeText: resumeContent,
                    jobTitle: jobTitle,
                    jobDescription: jobDescription || "Optimize for this role."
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

    const generateLatex = async () => {
        setGeneratingLatex(true);
        try {
            const res = await fetch("/api/tailor", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    resumeText: resumeContent,
                    jobTitle: jobTitle,
                    jobDescription: jobDescription || "Optimize for this role.",
                    mode: "latex"
                }),
            });
            const data = await res.json();
            setLatexCode(data.latex);
        } catch (error) {
            console.error("LaTeX Gen Error:", error);
        } finally {
            setGeneratingLatex(false);
        }
    };

    useEffect(() => {
        if (isOpen && resumeContent) {
            fetchSuggestions();
        }
    }, [isOpen, jobTitle, resumeContent]);

    const handleApply = () => {
        if (aiData?.optimizedBullet) {
            setResumeContent(prev =>
                prev + "\n\n[OPTIMIZED]\n" + aiData.optimizedBullet
            );
        }
    };

    const copyLatex = () => {
        if (latexCode) {
            navigator.clipboard.writeText(latexCode);
            alert("LaTeX code copied to clipboard!");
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
                        className="fixed right-0 top-0 h-full w-full max-w-4xl bg-nexus-dark border-l border-white/10 z-[101] p-8 shadow-2xl overflow-y-auto"
                    >
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-3xl font-black tracking-tighter text-white uppercase">Neural Optimizer</h2>
                                <p className="text-nexus-text-muted text-xs uppercase tracking-widest font-bold">Targeting: {jobTitle}</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Left: Suggestions & LaTeX */}
                            <div className="space-y-8">
                                <div className="glass p-6 rounded-3xl relative overflow-hidden">
                                    {loading && (
                                        <div className="absolute inset-0 bg-nexus-dark/60 backdrop-blur-sm flex items-center justify-center z-10">
                                            <div className="flex flex-col items-center gap-3">
                                                <Loader2 className="animate-spin text-nexus-brand" size={32} />
                                                <p className="text-xs font-black uppercase tracking-widest text-white/50">Analyzing Genome...</p>
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex items-center gap-2 mb-4">
                                        <Sparkles size={18} className="text-nexus-highlight" />
                                        <span className="text-xs uppercase tracking-widest font-black text-nexus-highlight">AI Insights</span>
                                    </div>

                                    <div className="space-y-4">
                                        {aiData ? (
                                            <>
                                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                                    <p className="text-[10px] text-white/40 mb-2 uppercase tracking-widest font-black">Optimization Reasoning</p>
                                                    <p className="text-xs text-white/80 italic">"{aiData.reasoning}"</p>
                                                </div>
                                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                                    <p className="text-[10px] text-white/40 mb-2 uppercase tracking-widest font-black">Strategic Keywords</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {aiData.suggestions.map(s => (
                                                            <span key={s} className="px-2 py-1 bg-nexus-brand/10 text-nexus-brand rounded text-[10px] font-bold uppercase">{s}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="py-8 text-center text-white/10 text-xs uppercase tracking-widest font-black">
                                                Waiting for analysis...
                                            </div>
                                        )}
                                    </div>

                                    <Button
                                        className="w-full mt-6 h-12 uppercase tracking-widest font-black text-[10px]"
                                        variant="primary"
                                        onClick={generateLatex}
                                        disabled={generatingLatex}
                                    >
                                        {generatingLatex ? <Loader2 className="animate-spin mr-2" /> : <FileCode className="mr-2" size={16} />}
                                        Generate Tailored LaTeX Resume
                                    </Button>
                                </div>

                                {latexCode && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="glass p-6 rounded-3xl border-nexus-brand/30 bg-nexus-brand/5"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-nexus-brand animate-pulse" />
                                                <span className="text-[10px] font-black uppercase text-nexus-brand tracking-widest">LaTeX Source Ready</span>
                                            </div>
                                            <button onClick={copyLatex} className="text-white/40 hover:text-white transition-colors">
                                                <Copy size={16} />
                                            </button>
                                        </div>
                                        <div className="bg-black/40 p-4 rounded-xl max-h-[300px] overflow-y-auto">
                                            <pre className="text-[10px] font-mono text-white/60 leading-relaxed overflow-x-auto">
                                                {latexCode}
                                            </pre>
                                        </div>
                                        <Button className="w-full mt-4 h-10 border-nexus-brand text-nexus-brand text-[10px] tracking-widest" variant="outline" onClick={copyLatex}>
                                            Copy Source for Overleaf
                                        </Button>
                                    </motion.div>
                                )}
                            </div>

                            {/* Right: Preview/Edit */}
                            <div className="space-y-4">
                                <label className="text-[10px] uppercase tracking-[0.3em] font-black text-white/30">Raw Genome Preview</label>
                                <div
                                    className="glass p-8 rounded-[2.5rem] min-h-[600px] font-mono text-xs text-white/60 leading-relaxed outline-none focus:ring-1 focus:ring-nexus-brand border-white/5 whitespace-pre-wrap overflow-y-auto"
                                    contentEditable
                                    onBlur={(e) => setResumeContent(e.currentTarget.textContent || "")}
                                    suppressContentEditableWarning
                                >
                                    {resumeContent}
                                </div>
                                <div className="flex items-center justify-between gap-4">
                                    <p className="text-[9px] text-white/20 uppercase font-black uppercase tracking-widest">Autosaving to local cache...</p>
                                    <Button variant="secondary" size="sm" className="px-6 text-[10px] font-black tracking-widest" onClick={handleApply} disabled={!aiData}>
                                        Apply Bullet
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
