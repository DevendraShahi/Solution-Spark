"use client";

/**
 * Country page (redesigned)
 *
 * - Full rewrite for a minimal, professional, neutral design (no gradients, no bright colors).
 * - Uses Tailwind utility classes with subtle shadows, borders, and muted palette.
 * - Keeps same data structure and layout/sections, but updates visual treatment.
 *
 * Notes:
 * - All interactive elements have focus-visible outlines for accessibility.
 * - Visual emphasis is achieved with spacing, typography, and restrained use of muted color tokens.
 */

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
    CheckCircle2,
    MapPin,
    Globe,
    Wallet,
    Clock,
    GraduationCap,
    Plane,
    ChevronRight,
    School,
    FileText,
    Phone,
    Building2,
    Users,
    ChevronDown,
    ChevronUp,
    Star,
    Award,
    Briefcase,
    Home,
    BookOpen,
    MapPinned,
    // Course icons
    Code,
    Cpu,
    Cog,
    Languages,
    Heart,
    TrendingUp,
    Settings,
    Monitor,
    Stethoscope,
    Calculator,
    Database,
    Laptop,
    Wrench,
    HeartPulse,
    BarChart3,
    DollarSign,
    Factory,
    Terminal,
    Building,
    LineChart,
    Leaf,
    Activity
} from "lucide-react";

import type { CountryData } from "@/types/country";

/** Country JSON data imports */
import japanData from "@/data/countries/japan.json";
import australiaData from "@/data/countries/australia.json";
import canadaData from "@/data/countries/canada.json";
import europeData from "@/data/countries/europe.json";

/** Map of id -> data */
const countryDataMap: Record<string, CountryData> = {
    japan: japanData as CountryData,
    australia: australiaData as CountryData,
    canada: canadaData as CountryData,
    europe: europeData as CountryData,
};

interface PageProps {
    params: Promise<{ country: string }>;
}

/** ------------------------------------------------------------------
 *  Page root - server component (async) that reads JSON and renders UI
 *  ----------------------------------------------------------------- */
export default async function CountryPage({ params }: PageProps) {
    const resolvedParams = await params;
    const countryId = resolvedParams.country;
    const country = countryDataMap[countryId];

    if (!country) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white text-slate-800">
            {/* HERO */}
            <header className="relative h-[420px] lg:h-[520px] w-full bg-slate-50 border-b border-slate-200">
                <Image
                    src={country.image}
                    alt={`Study in ${country.name}`}
                    fill
                    className="object-cover opacity-90"
                    priority
                />
                {/* subdued overlay for text readability */}
                <div className="absolute inset-0 bg-black/35" />

                <div className="absolute inset-x-0 bottom-0 pb-12">
                    <div className="container mx-auto px-6">
                        <nav className="flex items-center gap-3 text-sm text-slate-200 mb-4">
                            <Link href="/" className="hover:underline">Home</Link>
                            <ChevronRight className="w-4 h-4 text-slate-300" />
                            <Link href="/destinations" className="hover:underline">Destinations</Link>
                            <ChevronRight className="w-4 h-4 text-slate-300" />
                            <span className="text-slate-100 font-medium">{country.name}</span>
                        </nav>

                        <div className="flex items-end gap-8">
                            <div className="text-8xl lg:text-9xl drop-shadow-sm select-none" aria-hidden>
                                {country.flag}
                            </div>
                            <div className="max-w-3xl text-white">
                                <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight mb-3">
                                    Study in {country.name}
                                </h1>
                                <p className="text-base lg:text-lg leading-relaxed opacity-95">
                                    {country.description}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* CONTENT */}
            <div className="container mx-auto px-6 py-12 lg:py-16">
                <div className="flex flex-col lg:flex-row gap-10">
                    {/* LEFT: main content */}
                    <article className="flex-1 space-y-12">
                        {/* Why Study */}
                        <WhyStudySection data={country.whyStudyHere} countryName={country.name} />

                        {/* Cost of Living */}
                        <CostOfLivingSection data={country.costOfLiving} />

                        {/* Cost of Studying */}
                        <CostOfStudyingSection data={country.costOfStudying} />

                        {/* Universities */}
                        <UniversitiesSection universities={country.popularUniversities} />

                        {/* Courses */}
                        <CoursesSection courses={country.popularCourses} />

                        {/* Cities */}
                        <CitiesSection cities={country.topCities} />

                        {/* FAQ */}
                        <FAQSection faqs={country.faqs} />
                    </article>

                    {/* RIGHT: sticky sidebar */}
                    <aside className="lg:w-96">
                        <StickyQuickFacts country={country} />
                    </aside>
                </div>
            </div>
        </main>
    );
}

/** ------------------------------------------------------------------
 *  Why Study Section
 *  Simple clean cards with subtle border and shadow.
 *  ----------------------------------------------------------------- */
function WhyStudySection({ data, countryName }: { data: CountryData["whyStudyHere"]; countryName: string }) {
    return (
        <section aria-labelledby="why-study-heading" className="scroll-mt-24">
            <div className="mb-6 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center">
                    <Star className="w-5 h-5 text-slate-600" />
                </div>
                <h2 id="why-study-heading" className="text-2xl font-semibold text-slate-900">
                    Why Study in {countryName}
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {data.reasons.map((reason, idx) => (
                    <div
                        key={idx}
                        className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-md bg-slate-50 flex items-center justify-center">
                                <CheckCircle2 className="w-5 h-5 text-slate-600" />
                            </div>
                            <div>
                                <h3 className="font-medium text-slate-900">{reason.title}</h3>
                                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{reason.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

/** ------------------------------------------------------------------
 *  Cost of Living Section
 *  Neutral card with list of expenses and totals.
 *  ----------------------------------------------------------------- */
function CostOfLivingSection({ data }: { data: CountryData["costOfLiving"] }) {
    return (
        <section aria-labelledby="cost-living-heading" className="scroll-mt-24">
            <div className="mb-6 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-slate-600" />
                </div>
                <h2 id="cost-living-heading" className="text-2xl font-semibold text-slate-900">{data.title}</h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
                <p className="text-sm text-slate-600 mb-6">{data.description}</p>

                <div className="space-y-3 mb-6">
                    {data.monthlyExpenses.map((expense, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 rounded-md border border-slate-100">
                            <div>
                                <div className="text-sm font-medium text-slate-900">{expense.category}</div>
                                <div className="text-xs text-slate-500">{expense.description}</div>
                            </div>
                            <div className="text-sm font-semibold text-slate-800">{expense.amount}</div>
                        </div>
                    ))}
                </div>

                <div className="border-t border-slate-100 pt-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600 font-medium">Total Monthly</span>
                        <span className="text-lg font-semibold">{data.totalMonthly}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600 font-medium">Total Yearly</span>
                        <span className="text-lg font-semibold">{data.totalYearly}</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

/** ------------------------------------------------------------------
 *  Cost of Studying Section
 *  Neutral cards for study levels, optional country-specific fees, additional costs, scholarships.
 *  ----------------------------------------------------------------- */
function CostOfStudyingSection({ data }: { data: CountryData["costOfStudying"] }) {
    return (
        <section aria-labelledby="cost-study-heading" className="scroll-mt-24">
            <div className="mb-6 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-slate-600" />
                </div>
                <h2 id="cost-study-heading" className="text-2xl font-semibold text-slate-900">{data.title}</h2>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm space-y-6">
                <p className="text-sm text-slate-600">{data.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.levels.map((level, idx) => (
                        <div key={idx} className="p-4 border border-slate-100 rounded-md">
                            <div className="text-sm font-medium text-slate-800">{level.level}</div>
                            <div className="mt-2 text-lg font-semibold">{level.tuition}</div>
                            <div className="text-xs text-slate-500 mt-1">Duration: {level.duration}</div>
                            {level.note && <div className="text-xs text-slate-500 mt-2 italic">{level.note}</div>}
                        </div>
                    ))}
                </div>

                {data.countrySpecificFees && (
                    <div>
                        <h3 className="text-sm font-medium text-slate-800 mb-3">Country-specific fees</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {data.countrySpecificFees.map((fee, idx) => (
                                <div key={idx} className="p-3 border border-slate-100 rounded-md">
                                    <div className="text-sm font-medium">{fee.country}</div>
                                    <div className="text-base font-semibold mt-1">{fee.tuition}</div>
                                    {fee.semesterFee && <div className="text-xs text-slate-500 mt-1">+ {fee.semesterFee}</div>}
                                    {fee.note && <div className="text-xs text-slate-500 mt-2">{fee.note}</div>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {data.additionalCosts && (
                    <div>
                        <h3 className="text-sm font-medium text-slate-800 mb-2">Additional costs</h3>
                        <div className="space-y-2">
                            {data.additionalCosts.map((c, i) => (
                                <div key={i} className="flex items-center justify-between p-2 border border-slate-100 rounded-md">
                                    <span className="text-sm text-slate-700">{c.item}</span>
                                    <span className="text-sm font-medium">{c.cost}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="p-3 border border-slate-100 rounded-md bg-slate-50">
                    <div className="flex items-center gap-3 mb-2">
                        <Award className="w-4 h-4 text-slate-600" />
                        <h4 className="text-sm font-medium text-slate-800">Available scholarships</h4>
                    </div>
                    <ul className="list-disc pl-4 text-sm text-slate-700">
                        {data.scholarships.map((s, i) => (
                            <li key={i} className="mt-1">{s}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

/** ------------------------------------------------------------------
 *  Universities Section
 *  Two-column grid, minimal pill tags for specializations.
 *  ----------------------------------------------------------------- */
function UniversitiesSection({ universities }: { universities: CountryData["popularUniversities"] }) {
    return (
        <section aria-labelledby="universities-heading" className="scroll-mt-24">
            <div className="mb-6 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-slate-600" />
                </div>
                <h2 id="universities-heading" className="text-2xl font-semibold text-slate-900">Popular Universities</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {universities.map((uni, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between gap-4 mb-3">
                            <div>
                                <h3 className="text-lg font-medium text-slate-900">{uni.name}</h3>
                                <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                    <MapPin className="w-3.5 h-3.5" />
                                    <span>{uni.location}</span>
                                </div>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center">
                                <School className="w-4 h-4 text-slate-700" />
                            </div>
                        </div>

                        <div className="text-xs text-slate-500 mb-2">RANKING</div>
                        <div className="font-semibold text-slate-900 mb-3">{uni.ranking}</div>

                        <div className="text-xs text-slate-500 mb-2">SPECIALIZATIONS</div>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {uni.specializations.map((spec, i) => (
                                <span key={i} className="text-xs px-2 py-1 border border-slate-100 rounded-full text-slate-700">
                                    {spec}
                                </span>
                            ))}
                        </div>

                        <div className="pt-3 border-t border-slate-100">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-slate-600">Tuition</span>
                                <span className="font-semibold text-slate-900">{uni.tuition}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

/** ------------------------------------------------------------------
 *  Courses Section
 *  Redesigned with course icons, descriptions, and career scope.
 *  Icons displayed prominently, no demand badges.
 *  ----------------------------------------------------------------- */
function CoursesSection({ courses }: { courses: CountryData["popularCourses"] }) {
    return (
        <section aria-labelledby="courses-heading" className="scroll-mt-24">
            <div className="mb-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-sm">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                    <h2 id="courses-heading" className="text-2xl font-bold text-slate-900 tracking-tight">Popular Courses & Career Prospects</h2>
                    <p className="text-slate-500 text-sm mt-1">Top programs with high employability and growth potential</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {courses.map((course, idx) => {
                    // Map icon names to actual imported components
                    const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
                        Code,
                        Cpu,
                        Briefcase,
                        Cog,
                        Languages,
                        Heart,
                        TrendingUp,
                        Settings,
                        Monitor,
                        Stethoscope,
                        Calculator,
                        Database,
                        Laptop,
                        Award,
                        Wrench,
                        HeartPulse,
                        BarChart3,
                        DollarSign,
                        Factory,
                        Terminal,
                        Building,
                        LineChart,
                        Leaf,
                        Activity,
                    };

                    const IconComponent = iconMap[course.icon];

                    return (
                        <div key={idx} className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col h-full transform hover:-translate-y-1">
                            {/* Course Image Header */}
                            <div className="relative h-48 w-full shrink-0 overflow-hidden bg-slate-100">
                                {course.image && (
                                    <Image
                                        src={course.image}
                                        alt={course.course}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

                                {/* Floating Icon Badge */}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-md border border-white/50">
                                    {IconComponent && <IconComponent className="w-5 h-5 text-blue-600" />}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight group-hover:text-blue-700 transition-colors">
                                    {course.course}
                                </h3>

                                <p className="text-slate-600 text-sm mb-6 leading-relaxed flex-grow line-clamp-3 group-hover:line-clamp-none transition-all">
                                    {course.description}
                                </p>

                                {/* Scope Section */}
                                <div className="bg-slate-50 rounded-xl p-4 mb-5 border border-slate-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="p-1 rounded bg-orange-100 text-orange-700">
                                            <TrendingUp className="w-3.5 h-3.5" />
                                        </div>
                                        <span className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Career Scope</span>
                                    </div>
                                    <p className="text-sm text-slate-700 leading-relaxed">
                                        {course.scope}
                                    </p>
                                </div>

                                {/* Salary Information */}
                                <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                                    <div className="flex items-center gap-2 text-slate-500">
                                        <Wallet className="w-4 h-4" />
                                        <span className="text-sm font-medium">Avg. Salary</span>
                                    </div>
                                    <span className="text-lg font-bold text-slate-900">{course.averageSalary}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

/** ------------------------------------------------------------------
 *  Top Cities Section
 *  Card per city with metrics shown in a compact column.
 *  ----------------------------------------------------------------- */
export function CitiesSection({ cities }: { cities: CountryData["topCities"] }) {
    return (
        <section aria-labelledby="cities-heading" className="scroll-mt-24">
            {/* Section Header */}
            <div className="mb-6 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center">
                    <MapPinned className="w-5 h-5 text-slate-600" />
                </div>
                <h2 id="cities-heading" className="text-2xl font-semibold text-slate-900">
                    Top Student Cities
                </h2>
            </div>

            {/* City Cards */}
            <div className="space-y-5">
                {cities.map((city, idx) => (
                    <div
                        key={idx}
                        className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex flex-col md:flex-row">

                            {/* City Image */}
                            <div className="relative w-full md:w-64 h-40 md:h-auto">
                                <Image
                                    src={city.imageUrl}
                                    alt={city.name}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 256px"
                                />
                            </div>

                            {/* Content */}
                            <div className="flex-1 p-5 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                                        {city.name}
                                    </h3>

                                    <p className="text-sm text-slate-600 mb-3">
                                        {city.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {city.highlights.map((h, i) => (
                                            <span
                                                key={i}
                                                className="text-xs px-2 py-1 border border-slate-200 rounded-full text-slate-700 bg-slate-50"
                                            >
                                                {h}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Stats */}
                                <div className="mt-4 flex gap-3">
                                    <div className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-md text-center">
                                        <div className="text-xs text-slate-600">Students</div>
                                        <div className="text-sm font-semibold text-slate-900">
                                            {city.studentPopulation}
                                        </div>
                                    </div>
                                    <div className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-md text-center">
                                        <div className="text-xs text-slate-600">Universities</div>
                                        <div className="text-sm font-semibold text-slate-900">
                                            {city.universities}
                                        </div>
                                    </div>
                                    <div className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-md text-center">
                                        <div className="text-xs text-slate-600">Avg. Rent</div>
                                        <div className="text-sm font-semibold text-slate-900">
                                            {city.averageRent}
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

/** ------------------------------------------------------------------
 *  FAQ Section
 *  Collapsible items with a single open index, smooth height transition.
 *  ----------------------------------------------------------------- */
function FAQSection({ faqs }: { faqs: CountryData["faqs"] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section aria-labelledby="faq-heading" className="scroll-mt-24">
            <div className="mb-6 flex items-center gap-4">
                <div className="w-11 h-11 rounded-lg bg-slate-100 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-slate-600" />
                </div>
                <h2 id="faq-heading" className="text-2xl font-semibold text-slate-900">Frequently Asked Questions</h2>
            </div>

            <div className="space-y-3">
                {faqs.map((faq, idx) => (
                    <div key={idx} className="border border-slate-200 rounded-lg overflow-hidden">
                        <button
                            onClick={() => toggleFAQ(idx)}
                            className="w-full flex items-center justify-between p-4 text-left bg-white hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
                            aria-expanded={openIndex === idx}
                            aria-controls={`faq-panel-${idx}`}
                        >
                            <div>
                                <h3 className="text-sm font-medium text-slate-900">{faq.question}</h3>
                            </div>
                            <div className="ml-4 w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                                {openIndex === idx ? (
                                    <ChevronUp className="w-4 h-4 text-slate-700" />
                                ) : (
                                    <ChevronDown className="w-4 h-4 text-slate-700" />
                                )}
                            </div>
                        </button>

                        <div
                            id={`faq-panel-${idx}`}
                            className={`px-4 pb-4 transition-[max-height,opacity] duration-300 ease-in-out ${openIndex === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                            aria-hidden={openIndex !== idx}
                        >
                            <div className="pt-2 border-t border-slate-100">
                                <p className="text-sm text-slate-600">{faq.answer}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

/** ------------------------------------------------------------------
 *  Sticky Quick Facts Sidebar
 *  Compact summary card + CTA. Neutral styling, no gradients.
 *  ----------------------------------------------------------------- */
function StickyQuickFacts({ country }: { country: CountryData }) {
    return (
        <div className="sticky top-6 space-y-5">
            <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wide">Quick facts</h3>

                <dl className="space-y-3 text-sm text-slate-700">
                    <div className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-slate-50 rounded-md flex items-center justify-center">
                            <Plane className="w-4 h-4 text-slate-700" />
                        </div>
                        <div>
                            <dt className="text-xs text-slate-500">Visa success</dt>
                            <dd className="font-medium text-slate-900">{country.quickFacts.visaSuccess}</dd>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-slate-50 rounded-md flex items-center justify-center">
                            <Briefcase className="w-4 h-4 text-slate-700" />
                        </div>
                        <div>
                            <dt className="text-xs text-slate-500">Work rights</dt>
                            <dd className="font-medium text-slate-900">{country.quickFacts.workRights}</dd>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-slate-50 rounded-md flex items-center justify-center">
                            <Clock className="w-4 h-4 text-slate-700" />
                        </div>
                        <div>
                            <dt className="text-xs text-slate-500">Post-study visa</dt>
                            <dd className="font-medium text-slate-900">{country.quickFacts.postStudyVisa}</dd>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-slate-50 rounded-md flex items-center justify-center">
                            <GraduationCap className="w-4 h-4 text-slate-700" />
                        </div>
                        <div>
                            <dt className="text-xs text-slate-500">Universities</dt>
                            <dd className="font-medium text-slate-900">{country.quickFacts.universities}+</dd>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="w-9 h-9 bg-slate-50 rounded-md flex items-center justify-center">
                            <FileText className="w-4 h-4 text-slate-700" />
                        </div>
                        <div>
                            <dt className="text-xs text-slate-500">Language req.</dt>
                            <dd className="font-medium text-slate-900">{country.quickFacts.languageRequirement}</dd>
                        </div>
                    </div>

                    <div>
                        <dt className="text-xs text-slate-500">Intakes</dt>
                        <div className="mt-2 flex flex-wrap gap-2">
                            {country.quickFacts.intakes.map((i, idx) => (
                                <span key={idx} className="text-xs px-2 py-1 border border-slate-100 rounded-md text-slate-700">
                                    {i}
                                </span>
                            ))}
                        </div>
                    </div>
                </dl>
            </div>

            <div className="bg-slate-900 text-white rounded-lg p-5 shadow-sm">
                <div className="text-center space-y-3">
                    <div className="w-12 h-12 bg-slate-800 rounded-md flex items-center justify-center mx-auto">
                        <Phone className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-semibold">Ready to begin?</h4>
                    <p className="text-sm text-slate-300">Get free expert counselling for {country.name}.</p>

                    <Link
                        href="/contact"
                        className="mt-3 inline-block w-full text-center py-2 rounded-md bg-white text-slate-900 font-semibold hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white"
                    >
                        Book Free Consultation
                    </Link>

                    <div className="mt-3 text-xs text-slate-300 flex items-center justify-center gap-2">
                        <Phone className="w-3.5 h-3.5" />
                        <span>Call: 01-4220880</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
