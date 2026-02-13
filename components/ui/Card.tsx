"use client";

import React from "react";

interface CardProps {
    children: React.ReactNode;
    className?: string;
    glow?: boolean;
}

export function Card({ children, className = "", glow = false }: CardProps) {
    return (
        <div className={`relative group ${className}`}>
            {glow && (
                <div className="absolute -inset-1 bg-nexus-brand/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
            )}
            <div className="relative glass rounded-3xl p-6 h-full">
                {children}
            </div>
        </div>
    );
}
