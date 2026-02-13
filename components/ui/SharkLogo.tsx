"use client";

import Image from "next/image";

interface SharkLogoProps {
    size?: number;
    className?: string;
}

export function SharkLogo({ size = 40, className = "" }: SharkLogoProps) {
    return (
        <Image
            src="/shark-logo.svg"
            alt="Shark Logo"
            width={size}
            height={size}
            className={`object-contain ${className}`}
            priority
        />
    );
}
