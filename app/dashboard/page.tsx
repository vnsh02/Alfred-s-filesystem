"use client";

import React, { useState } from "react";
import { UploadCloud, FileText, CheckCircle, AlertCircle, Wand2, Download, ChevronRight } from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function DashboardPage() {
    // State
    const [file, setFile] = useState<File | null>(null);
    const [jd, setJd] = useState("");
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<any>(null); // { score, missingKeywords, etc. }
    const [isGenerating, setIsGenerating] = useState(false);
    const [pdfUrl, setPdfUrl] = useState<string | null>(null);

    // Handlers
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleAnalyze = async () => {
        if (!file || !jd) return;
        setIsAnalyzing(true);

        const formData = new FormData();
        formData.append("resume", file);
        formData.append("jobDescription", jd);

        try {
            const res = await fetch("/api/analyze", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            setAnalysisResult(data);
        } catch (err) {
            console.error(err);
            alert("Analysis failed");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleGenerate = async () => {
        if (!analysisResult) return;
        setIsGenerating(true);

        try {
            const res = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    originalResumeText: "MOCK TEXT FOR DEMO (Real app passes this from parse)", // In real app, passes text from analyze step
                    jobDescription: jd,
                    missingKeywords: analysisResult.missingData || [],
                    aggressiveness: 50
                })
            });

            if (res.ok) {
                const blob = await res.blob();
                const url = URL.createObjectURL(blob);
                setPdfUrl(url);
            } else {
                const err = await res.json();
                alert("Generation failed: " + err.error);
            }
        } catch (e) {
            console.error(e);
            alert("Generation Error");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="flex h-full">
                {/* Center Panel: Inputs & Analysis */}
                <div className="flex-1 p-8 overflow-y-auto border-r border-white/10">
                    <header className="mb-8">
                        <h1 className="text-3xl font-bold mb-2">Create New Application</h1>
                        <p className="text-slate-400">Optimize your resume for a specific job description.</p>
                    </header>

                    {/* Input Zone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        {/* Box A: Resume Upload */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-nexus-brand/50 transition-colors flex flex-col items-center justify-center min-h-[200px] border-dashed relative">
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={handleFileChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <div className="p-4 bg-nexus-brand/10 rounded-full mb-4">
                                <UploadCloud className="w-8 h-8 text-nexus-brand" />
                            </div>
                            <p className="font-medium text-lg mb-1">{file ? file.name : "Upload Master Resume"}</p>
                            <p className="text-sm text-slate-500">Drag & drop or click to browse (PDF)</p>
                        </div>

                        {/* Box B: JD Input */}
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[200px] flex flex-col">
                            <div className="flex items-center gap-2 mb-3 text-nexus-brand">
                                <FileText className="w-5 h-5" />
                                <span className="font-medium">Job Description</span>
                            </div>
                            <textarea
                                className="flex-1 bg-transparent border-none resize-none focus:ring-0 text-sm placeholder:text-slate-600 w-full h-full"
                                placeholder="Paste the job description here..."
                                value={jd}
                                onChange={(e) => setJd(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex justify-center mb-12">
                        <button
                            onClick={handleAnalyze}
                            disabled={!file || !jd || isAnalyzing}
                            className="px-8 py-4 bg-nexus-brand hover:bg-nexus-highlight text-white rounded-full font-bold text-lg shadow-lg shadow-nexus-brand/25 transition-all flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isAnalyzing ? (
                                <>Analyzing...</>
                            ) : (
                                <>Analyze & Score <ChevronRight className="w-5 h-5" /></>
                            )}
                        </button>
                    </div>

                    {/* Analysis View (Conditional) */}
                    {analysisResult && (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8">

                            {/* Score & Stats */}
                            <div className="grid grid-cols-3 gap-4">
                                <div className="col-span-1 bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center">
                                    <div className="relative w-32 h-32 flex items-center justify-center">
                                        <svg className="w-full h-full" viewBox="0 0 36 36">
                                            <path
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                fill="none"
                                                stroke="#334155"
                                                strokeWidth="3"
                                            />
                                            <path
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                fill="none"
                                                stroke="#61A198"
                                                strokeWidth="3"
                                                strokeDasharray={`${analysisResult.score}, 100`}
                                                className="drop-shadow-[0_0_10px_rgba(97,161,152,0.5)]"
                                            />
                                        </svg>
                                        <div className="absolute flex flex-col items-center">
                                            <span className="text-3xl font-bold">{analysisResult.score}%</span>
                                            <span className="text-xs text-slate-400">ATS Score</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <h3 className="font-semibold mb-4 flex items-center gap-2">
                                        <AlertCircle className="w-5 h-5 text-red-400" /> Missing Keywords
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {analysisResult.missingData?.map((kw: string, i: number) => (
                                            <span key={i} className="px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full text-sm">
                                                {kw}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* AI Tailor Controls */}
                            <div className="bg-gradient-to-br from-nexus-brand/10 to-transparent border border-nexus-brand/20 rounded-2xl p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h3 className="text-xl font-bold flex items-center gap-2">
                                        <Wand2 className="w-6 h-6 text-nexus-brand" /> AI Tailor
                                    </h3>
                                    {/* Switches/Sliders would go here */}
                                </div>

                                <p className="text-sm text-slate-400 mb-6">
                                    The AI will rewrite your bullet points to naturally include the missing keywords while maintaining your original tone.
                                </p>

                                <button
                                    onClick={handleGenerate}
                                    disabled={isGenerating}
                                    className="w-full py-3 bg-white text-nexus-dark font-bold rounded-xl hover:bg-slate-200 transition-colors flex justify-center items-center gap-2"
                                >
                                    {isGenerating ? "Rewriting..." : "Generate Tailored Resume"}
                                </button>
                            </div>

                        </div>
                    )}
                </div>

                {/* Right Panel: Preview & Export */}
                <div className="w-[450px] bg-black/20 backdrop-blur-md flex flex-col border-l border-white/10">
                    <div className="p-4 border-b border-white/10 flex justify-between items-center">
                        <h3 className="font-semibold">Preview</h3>
                        <div className="flex gap-2">
                            <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white" title="Download Source">
                                <FileText className="w-4 h-4" />
                            </button>
                            <button className="p-2 bg-nexus-brand text-white rounded-lg hover:bg-nexus-highlight" title="Download PDF">
                                <Download className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 bg-slate-900/50 p-4 flex items-center justify-center overflow-auto">
                        {pdfUrl ? (
                            <iframe src={pdfUrl} className="w-full h-full rounded-lg border border-white/10 shadow-2xl" />
                        ) : (
                            <div className="text-center text-slate-500">
                                <FileText className="w-12 h-12 mx-auto mb-3 opacity-20" />
                                <p>Generated preview will appear here</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
