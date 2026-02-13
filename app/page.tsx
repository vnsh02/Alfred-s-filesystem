"use client";

import { useState, useRef } from "react";
import { Upload, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export default function LandingPage() {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileAction = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement> | React.DragEvent) => {
    let file: File | null = null;

    if ("files" in e.target && e.target.files) {
      file = e.target.files[0];
    } else if ("dataTransfer" in e && e.dataTransfer.files) {
      e.preventDefault();
      file = e.dataTransfer.files[0];
    }

    if (!file || file.type !== "application/pdf") {
      if (file) alert("Please upload a PDF file.");
      return;
    }

    setIsUploading(true);
    setUploadStatus("idle");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/upload-resume", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const { extractedText } = await response.json();

        // Step 2: Extract structured data
        const extractRes = await fetch("/api/extract", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: extractedText }),
        });

        if (extractRes.ok) {
          const profileData = await extractRes.json();
          // Store in localStorage for the dashboard to use
          localStorage.setItem("userProfile", JSON.stringify(profileData));
          localStorage.setItem("resumeText", extractedText);

          setUploadStatus("success");
          setTimeout(() => {
            router.push("/dashboard");
          }, 1500);
        } else {
          setUploadStatus("error");
          alert("Failed to analyze resume structure.");
        }
      } else {
        const err = await response.json();
        alert(err.error || "Upload failed");
        setUploadStatus("error");
      }
    } catch (error) {
      console.error(error);
      setUploadStatus("error");
    } finally {
      setIsUploading(false);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-nexus-dark text-white flex flex-col font-sans selection:bg-nexus-brand selection:text-white">
      <Header />

      <main className="flex-1 flex flex-col justify-center relative">

        {/* Ambient Background - More abstract and premium */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] bg-nexus-brand/5 blur-[120px] rounded-full mix-blend-screen animate-pulse-slow" />
          <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-blue-500/5 blur-[100px] rounded-full mix-blend-screen" />
        </div>

        {/* Hero Section */}
        <section className="relative px-6 py-20 flex flex-col items-center justify-center min-h-[85vh]">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center z-10">

            {/* Left Column: Copy */}
            <div className="flex flex-col gap-10 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-8"
              >
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase italic text-white">
                  Stop Searching. <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-nexus-brand to-white text-glow">Start Interviewing.</span>
                </h1>

                <p className="text-lg text-white/50 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                  Sharkyyy is the first <span className="text-white">autonomous career agent</span>. It scans the web, tailors your resume for every single job, and applies on your behalf 24/7.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-4">
                  <Link href="/dashboard">
                    <Button
                      size="lg"
                      className="h-14 px-10 rounded-full text-xs font-black tracking-[0.2em] uppercase bg-nexus-brand text-white hover:bg-white hover:text-nexus-dark transition-all duration-300 shadow-[0_0_20px_rgba(97,161,152,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] flex items-center gap-2"
                    >
                      Dashboard <ArrowRight size={16} />
                    </Button>
                  </Link>
                  <Link href="/process" className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors group">
                    View Logic <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Visual placeholder / Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative w-full max-w-md mx-auto lg:ml-auto"
            >
              <Link href="/dashboard" className="relative group block">
                {/* Glowing Border Layout */}
                <div className="absolute -inset-0.5 bg-gradient-to-br from-nexus-brand/30 to-blue-600/30 rounded-3xl blur opacity-30 group-hover:opacity-75 transition duration-500" />

                <div className="relative bg-nexus-dark border border-white/10 rounded-3xl p-1 overflow-hidden">
                  <div className="bg-[#050b14] rounded-[1.4rem] p-8 min-h-[420px] flex flex-col items-center justify-center gap-8 relative overflow-hidden text-center">

                    {/* Grid Background inside card */}
                    <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10 pointer-events-none" />

                    <div className="w-24 h-24 rounded-3xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-nexus-brand group-hover:scale-105 group-hover:bg-white/[0.05] group-hover:border-nexus-brand/30 transition-all duration-500">
                      <ShieldCheck size={48} strokeWidth={1} />
                    </div>

                    <div className="space-y-4 z-10">
                      <h3 className="text-3xl font-bold text-white tracking-tight">Dashboard</h3>
                      <p className="text-white/40 text-[10px] uppercase tracking-widest font-mono max-w-[200px] mx-auto">
                        Your professional career command center is ready.
                      </p>
                      <div className="pt-4">
                        <span className="inline-flex items-center gap-2 text-nexus-brand text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all">
                          DASHBOARD <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
