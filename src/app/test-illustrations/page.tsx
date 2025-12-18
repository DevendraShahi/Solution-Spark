"use client";

import React from "react";
import {
    HeroIllustration,
    ContactIllustration,
    UniversityIllustration,
    CostIllustration,
    VisaIllustration,
    WorkIllustration
} from "@/components/ui/Illustrations";

export default function TestIllustrationsPage() {
    return (
        <div className="min-h-screen bg-slate-50 p-12 space-y-12">
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Illustration Debug Page</h1>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold">Hero Illustration</h2>
                <div className="border border-slate-300 p-4 rounded bg-white max-w-2xl">
                    <HeroIllustration className="w-full h-auto" />
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold">Contact Illustration</h2>
                <div className="border border-slate-300 p-4 rounded bg-white max-w-xl">
                    <ContactIllustration className="w-full h-auto" />
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold">University Illustration</h2>
                <div className="border border-slate-300 p-4 rounded bg-white max-w-md">
                    <UniversityIllustration className="w-full h-auto" />
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold">Cost Illustration</h2>
                <div className="border border-slate-300 p-4 rounded bg-white max-w-md">
                    <CostIllustration className="w-full h-auto" />
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold">Visa Illustration</h2>
                <div className="border border-slate-300 p-4 rounded bg-white max-w-md">
                    <VisaIllustration className="w-full h-auto" />
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-xl font-semibold">Work Illustration</h2>
                <div className="border border-slate-300 p-4 rounded bg-white max-w-md">
                    <WorkIllustration className="w-full h-auto" />
                </div>
            </section>
        </div>
    );
}
