"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, GraduationCap } from "lucide-react";
import { destinations } from "@/lib/destinations";
import { useLanguage } from "@/components/providers";

export default function DestinationsPage() {
    const { t } = useLanguage();

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 py-16 lg:py-24">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h1 className="text-4xl lg:text-5xl font-bold font-display text-slate-900 dark:text-white mb-4">
                        Choose Your Destination
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400">
                        Expert counseling for the world's top study destinations.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {Object.values(destinations).map((country) => (
                        <Link
                            href={`/destinations/${country.id}`}
                            key={country.id}
                            className="group bg-white dark:bg-slate-900 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-800 transition-all"
                        >
                            {/* Image */}
                            <div className="aspect-[16/9] overflow-hidden relative">
                                <Image
                                    src={country.image}
                                    alt={country.name}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-3">
                                    <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white">{country.name}</h2>
                                    <span className="text-3xl">{country.flag}</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400 mb-4">
                                    <span className="flex items-center gap-1">
                                        <GraduationCap className="w-4 h-4" /> {country.universities}+ Universities
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-4 h-4" /> {country.intakes[0]} Intake
                                    </span>
                                </div>
                                <div className="flex items-center text-orange-600 font-semibold text-sm">
                                    Learn More <ArrowRight className="ml-2 w-4 h-4" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </main>
    );
}
