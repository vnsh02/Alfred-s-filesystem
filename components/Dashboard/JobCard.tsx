"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Briefcase, MapPin } from "lucide-react";

interface JobCardProps {
    title: string;
    company: string;
    location: string;
    matchScore: number;
    onTailor: () => void;
}

export function JobCard({ title, company, location, matchScore, onTailor }: JobCardProps) {
    return (
        <Card className="hover:scale-[1.02] transition-transform duration-300">
            <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-2xl bg-nexus-brand/10 flex items-center justify-center text-nexus-brand">
                    <Briefcase size={24} />
                </div>
                <div className="text-right">
                    <span className="text-nexus-highlight text-2xl font-black tracking-tighter">{matchScore}%</span>
                    <p className="text-[10px] uppercase tracking-widest text-white/40">Match Score</p>
                </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
            <p className="text-nexus-text-muted font-bold mb-4">{company}</p>

            <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-widest mb-6">
                <MapPin size={14} />
                <span>{location}</span>
            </div>

            <Button variant="primary" className="w-full" onClick={onTailor}>
                Tailor & Apply
            </Button>
        </Card>
    );
}
