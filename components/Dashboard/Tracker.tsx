"use client";

import { Card } from "@/components/ui/Card";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

interface Application {
    id: string;
    title: string;
    company: string;
    status: string;
}

const DUMMY_APPS: Application[] = [
    { id: "1", title: "Frontend Engineer", company: "Nexus AI", status: "Applied" },
    { id: "2", title: "Product Designer", company: "Linear", status: "Interview" },
    { id: "3", title: "Full Stack Dev", company: "Vercel", status: "Rejected" },
    { id: "4", title: "UI Engineer", company: "Stripe", status: "Offer" },
];

export function ApplicationTracker() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {STATUSES.map((status) => (
                <div key={status} className="flex flex-col gap-4">
                    <div className="flex items-center justify-between px-2">
                        <h4 className="text-[10px] items-center uppercase tracking-[0.2em] font-black text-white/50 flex gap-2">
                            <span className={`w-2 h-2 rounded-full ${status === "Applied" ? "bg-blue-400" :
                                status === "Interview" ? "bg-nexus-brand" :
                                    status === "Offer" ? "bg-nexus-highlight" : "bg-red-400"
                                }`} />
                            {status}
                        </h4>
                        <span className="text-[10px] text-white/20 font-bold">
                            {DUMMY_APPS.filter(a => a.status === status).length}
                        </span>
                    </div>

                    <div className="flex flex-col gap-3">
                        {DUMMY_APPS.filter(a => a.status === status).map((app) => (
                            <Card key={app.id} className="!p-4 bg-white/5 hover:bg-white/10 border-white/5">
                                <p className="text-sm font-bold text-white mb-1">{app.title}</p>
                                <p className="text-[10px] uppercase tracking-wider text-nexus-text-muted">{app.company}</p>
                            </Card>
                        ))}
                        {DUMMY_APPS.filter(a => a.status === status).length === 0 && (
                            <div className="h-24 rounded-2xl border-2 border-dashed border-white/5 flex items-center justify-center">
                                <p className="text-[10px] uppercase tracking-widest text-white/10">Empty</p>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
