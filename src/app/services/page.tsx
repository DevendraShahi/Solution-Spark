"use client";
import React from "react";
import Link from "next/link";
import {
    CheckCircle2,
    ArrowRight,
    Clock,
    Users,
    Award,
    Sparkles,
    Star
} from "lucide-react";

export default function ServicesPage() {
    return (
        <main className="min-h-screen">

            {/* === HERO SECTION === */}
            <section className="relative py-20 lg:py-28 bg-gradient-to-br from-orange-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-orange-200 dark:border-orange-900 rounded-full text-sm font-medium text-orange-600 dark:text-orange-400 mb-6">
                            <Sparkles className="w-4 h-4" />
                            Complete Study Abroad Solutions
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                            Our <span className="text-orange-600">Services</span>
                        </h1>

                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
                            From initial counseling to post-arrival support, we provide end-to-end services to make your study abroad journey seamless and successful.
                        </p>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-6 mt-12 max-w-2xl mx-auto">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-orange-600 mb-1">500+</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">Students Placed</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-orange-600 mb-1">98%</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">Visa Success</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-orange-600 mb-1">10+</div>
                                <div className="text-sm text-slate-600 dark:text-slate-400">Years Experience</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* === MAIN SERVICES GRID === */}
            <section className="py-20 bg-white dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                            {/* Service 1: Career Counseling */}
                            <div className="group bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-800 p-8 rounded-2xl border border-blue-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300">
                                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <img src="https://img.icons8.com/fluency/96/consultation.png" alt="counseling" className="w-10 h-10" />
                                </div>

                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                                    Free Career Counseling
                                </h3>

                                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                    Our experienced counselors help you choose the right country, university, and course based on your academic background, career goals, and budget.
                                </p>

                                <div className="space-y-3 mb-6">
                                    {[
                                        "One-on-one personalized sessions",
                                        "Academic profile evaluation",
                                        "Country & university selection guidance",
                                        "Course and career pathway planning",
                                        "Budget and scholarship counseling"
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                            <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-6 border-t border-blue-100 dark:border-slate-700">
                                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                        <Clock className="w-4 h-4" />
                                        Duration: 30-45 minutes per session
                                    </div>
                                </div>
                            </div>

                            {/* Service 2: Visa Processing */}
                            <div className="group bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-800 p-8 rounded-2xl border border-blue-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300">
                                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <img src="https://img.icons8.com/fluency/96/passport.png" alt="visa" className="w-10 h-10" />
                                </div>

                                <div className="flex items-center gap-3 mb-4">
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                                        Visa Processing
                                    </h3>
                                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold rounded-full">
                                        98% Success
                                    </span>
                                </div>

                                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                    Complete visa application support with expert guidance on documentation, interview preparation, and submission process for Japan and Australia.
                                </p>

                                <div className="space-y-3 mb-6">
                                    {[
                                        "Document checklist and preparation",
                                        "Application form filling assistance",
                                        "Financial documentation guidance",
                                        "COE (Certificate of Eligibility) processing",
                                        "Visa interview preparation (if required)",
                                        "Application tracking and follow-up"
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                            <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-6 border-t border-blue-100 dark:border-slate-700">
                                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                        <Clock className="w-4 h-4" />
                                        Processing Time: 2-4 months (country dependent)
                                    </div>
                                </div>
                            </div>

                            {/* Service 3: Language Classes */}
                            <div className="group bg-gradient-to-br from-orange-50 to-white dark:from-slate-900 dark:to-slate-800 p-8 rounded-2xl border border-orange-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300">
                                <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <img src="https://img.icons8.com/fluency/96/books.png" alt="language" className="w-10 h-10" />
                                </div>

                                <div className="flex items-center gap-3 mb-4">
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                                        Language Preparation
                                    </h3>
                                    <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-bold rounded-full">
                                        FREE Classes
                                    </span>
                                </div>

                                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                    Free Japanese and English test preparation classes to help you meet language requirements for university admission and visa applications.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                    <div className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-orange-100 dark:border-slate-700">
                                        <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-sm">Japanese Language</h4>
                                        <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                                            <li>• JLPT (N5, N4, N3)</li>
                                            <li>• NAT Test preparation</li>
                                            <li>• Basic conversation skills</li>
                                            <li>• Hiragana, Katakana, Kanji</li>
                                        </ul>
                                    </div>
                                    <div className="p-4 bg-white dark:bg-slate-900 rounded-lg border border-orange-100 dark:border-slate-700">
                                        <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-sm">English Language</h4>
                                        <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                                            <li>• PTE preparation</li>
                                            <li>• IELTS training</li>
                                            <li>• TOEFL guidance</li>
                                            <li>• Speaking & writing practice</li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-orange-100 dark:border-slate-700">
                                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                        <Users className="w-4 h-4" />
                                        Small batch sizes for personalized attention
                                    </div>
                                </div>
                            </div>

                            {/* Service 4: University Application */}
                            <div className="group bg-gradient-to-br from-orange-50 to-white dark:from-slate-900 dark:to-slate-800 p-8 rounded-2xl border border-orange-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300">
                                <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <img src="https://img.icons8.com/fluency/96/graduation-cap.png" alt="university" className="w-10 h-10" />
                                </div>

                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                                    University Application Support
                                </h3>

                                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                    Complete assistance with university selection, application preparation, and submission to ensure your admission to top institutions worldwide.
                                </p>

                                <div className="space-y-3 mb-6">
                                    {[
                                        "University shortlisting based on profile",
                                        "Application form completion",
                                        "Statement of Purpose (SOP) guidance",
                                        "Letter of Recommendation (LOR) support",
                                        "Document preparation and verification",
                                        "Application submission and tracking"
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                                            <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-6 border-t border-orange-100 dark:border-slate-700">
                                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                        <Award className="w-4 h-4" />
                                        Partnered with 700+ universities globally
                                    </div>
                                </div>
                            </div>

                            {/* Service 5: Pre-Departure */}
                            <div className="group bg-gradient-to-br from-blue-50 to-white dark:from-slate-900 dark:to-slate-800 p-8 rounded-2xl border border-blue-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300">
                                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <img src="https://img.icons8.com/fluency/96/airplane-take-off.png" alt="departure" className="w-10 h-10" />
                                </div>

                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                                    Pre-Departure Orientation
                                </h3>

                                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                    Comprehensive orientation sessions to prepare you for life abroad, covering accommodation, culture, academics, and practical tips.
                                </p>

                                <div className="space-y-3 mb-6">
                                    {[
                                        "Cultural orientation and etiquette",
                                        "Accommodation search guidance",
                                        "Banking and financial setup tips",
                                        "Health insurance information",
                                        "Airport pickup arrangements",
                                        "Packing checklist and travel tips"
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                            <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-6 border-t border-blue-100 dark:border-slate-700">
                                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                        <Clock className="w-4 h-4" />
                                        2-3 sessions before departure
                                    </div>
                                </div>
                            </div>

                            {/* Service 6: Post-Arrival Support */}
                            <div className="group bg-gradient-to-br from-orange-50 to-white dark:from-slate-900 dark:to-slate-800 p-8 rounded-2xl border border-orange-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300">
                                <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <img src="https://img.icons8.com/fluency/96/handshake.png" alt="support" className="w-10 h-10" />
                                </div>

                                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                                    Post-Arrival Assistance
                                </h3>

                                <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                                    Ongoing support even after you reach your destination to help with university enrollment, residence card, and settling in smoothly.
                                </p>

                                <div className="space-y-3 mb-6">
                                    {[
                                        "University enrollment guidance",
                                        "Residence card application help",
                                        "Part-time job search assistance",
                                        "Local network and community connections",
                                        "Emergency support and consultation",
                                        "Continuous mentorship"
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                                            <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-6 border-t border-orange-100 dark:border-slate-700">
                                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                        <Users className="w-4 h-4" />
                                        24/7 support via phone and email
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* === PROCESS TIMELINE === */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                Your Journey With Us
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 text-lg">
                                A step-by-step process designed for your success
                            </p>
                        </div>

                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-orange-200 dark:bg-orange-900 -translate-x-1/2"></div>

                            {/* Timeline Items */}
                            <div className="space-y-12">
                                {[
                                    {
                                        step: "Step 1",
                                        title: "Initial Consultation",
                                        desc: "Free counseling session to understand your goals and evaluate your profile.",
                                        duration: "Week 1",
                                        icon: "https://img.icons8.com/fluency/96/consultation.png"
                                    },
                                    {
                                        step: "Step 2",
                                        title: "Country & University Selection",
                                        desc: "Shortlist the best universities and courses that match your aspirations.",
                                        duration: "Week 2-3",
                                        icon: "https://img.icons8.com/fluency/96/globe.png"
                                    },
                                    {
                                        step: "Step 3",
                                        title: "Application Preparation",
                                        desc: "Prepare all documents, SOP, LOR, and submit university applications.",
                                        duration: "Week 4-8",
                                        icon: "https://img.icons8.com/fluency/96/documents.png"
                                    },
                                    {
                                        step: "Step 4",
                                        title: "Language Training",
                                        desc: "Attend free JLPT/PTE classes while waiting for university responses.",
                                        duration: "Ongoing",
                                        icon: "https://img.icons8.com/fluency/96/books.png"
                                    },
                                    {
                                        step: "Step 5",
                                        title: "Visa Processing",
                                        desc: "Complete visa documentation and submission with our expert guidance.",
                                        duration: "Month 3-4",
                                        icon: "https://img.icons8.com/fluency/96/passport.png"
                                    },
                                    {
                                        step: "Step 6",
                                        title: "Pre-Departure & Travel",
                                        desc: "Final orientation, travel arrangements, and departure to your destination.",
                                        duration: "Month 5-6",
                                        icon: "https://img.icons8.com/fluency/96/airplane-take-off.png"
                                    }
                                ].map((item, idx) => (
                                    <div key={idx} className="relative">
                                        <div className={`flex flex-col md:flex-row gap-8 items-center ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                                            {/* Content */}
                                            <div className={`flex-1 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                                <div className="inline-block px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-bold rounded-full mb-2">
                                                    {item.step}
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                                                <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">{item.desc}</p>
                                                <div className="text-xs text-slate-500 dark:text-slate-500 font-medium">{item.duration}</div>
                                            </div>

                                            {/* Icon */}
                                            <div className="relative z-10 flex-shrink-0">
                                                <div className="w-20 h-20 bg-white dark:bg-slate-800 rounded-full border-4 border-orange-200 dark:border-orange-900 flex items-center justify-center shadow-lg">
                                                    <img src={item.icon} alt={item.title} className="w-10 h-10" />
                                                </div>
                                            </div>

                                            {/* Spacer */}
                                            <div className="flex-1 hidden md:block"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* === WHY CHOOSE OUR SERVICES === */}
            <section className="py-20 bg-white dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                Why Students Trust Us
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
                                Our commitment to excellence and student success sets us apart
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                {
                                    icon: "https://img.icons8.com/fluency/96/best-seller.png",
                                    title: "10+ Years Experience",
                                    desc: "Proven track record in study abroad consulting since 2014"
                                },
                                {
                                    icon: "https://img.icons8.com/fluency/96/handshake-heart.png",
                                    title: "Honest Guidance",
                                    desc: "Transparent counseling with no hidden fees or false promises"
                                },
                                {
                                    icon: "https://img.icons8.com/fluency/96/students.png",
                                    title: "500+ Success Stories",
                                    desc: "Students successfully placed in Japan, Australia & beyond"
                                },
                                {
                                    icon: "https://img.icons8.com/fluency/96/guarantee.png",
                                    title: "98% Visa Success",
                                    desc: "Industry-leading visa approval rate for our students"
                                }
                            ].map((feature, idx) => (
                                <div key={idx} className="text-center p-6 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-800 transition-colors">
                                    <img src={feature.icon} alt={feature.title} className="w-16 h-16 mx-auto mb-4" />
                                    <h3 className="font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* === PRICING/PACKAGES SECTION === */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                Service Packages
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 text-lg">
                                Choose the package that best fits your needs
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                            {/* Basic Package */}
                            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-800 transition-all">
                                <div className="text-center mb-6">
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Consultation Only</h3>
                                    <div className="text-4xl font-bold text-orange-600 mb-2">FREE</div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Perfect for exploring options</p>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {[
                                        "Initial career counseling",
                                        "Country selection guidance",
                                        "University recommendations",
                                        "Course suggestions"
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                            <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/contact"
                                    className="block w-full py-3 text-center bg-slate-900 dark:bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors"
                                >
                                    Book Free Session
                                </Link>
                            </div>

                            {/* Standard Package */}
                            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border-2 border-orange-400 dark:border-orange-600 relative hover:shadow-2xl transition-all">
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-orange-600 text-white text-xs font-bold rounded-full">
                                    MOST POPULAR
                                </div>

                                <div className="text-center mb-6">
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Complete Application</h3>
                                    <div className="text-4xl font-bold text-orange-600 mb-2">
                                        Contact Us
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">For transparent pricing</p>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {[
                                        "All consultation services",
                                        "University application support",
                                        "Document preparation",
                                        "SOP/LOR guidance",
                                        "Application submission",
                                        "Free language classes"
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                                            <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/contact"
                                    className="block w-full py-3 text-center bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-colors"
                                >
                                    Get Started
                                </Link>
                            </div>

                            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-800 transition-all">
                                <div className="text-center mb-6">
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Full Support</h3>
                                    <div className="text-4xl font-bold text-orange-600 mb-2">
                                        Contact Us
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">End-to-end premium service</p>
                                </div>

                                <ul className="space-y-3 mb-8">
                                    {[
                                        "Everything in Complete package",
                                        "Complete visa processing",
                                        "Financial documentation support",
                                        "Visa interview preparation",
                                        "Pre-departure orientation",
                                        "Post-arrival assistance",
                                        "Priority support"
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                                            <span className="text-sm text-slate-700 dark:text-slate-300">{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/contact"
                                    className="block w-full py-3 text-center bg-slate-900 dark:bg-slate-700 text-white font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors"
                                >
                                    Contact for Details
                                </Link>
                            </div>

                        </div>

                        <div className="mt-8 text-center">
                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                All packages include personalized support. Contact us for custom solutions tailored to your needs.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* === TESTIMONIALS === */}
            <section className="py-20 bg-white dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                What Our Students Say
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 text-lg">
                                Real experiences from students we've helped achieve their dreams
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    name: "Rajesh Sharma",
                                    destination: "Tokyo, Japan",
                                    image: "https://img.icons8.com/fluency/96/user-male-circle.png",
                                    text: "The team at Solution Spark made my dream of studying in Japan a reality. The free Japanese classes were incredibly helpful, and their visa guidance was perfect."
                                },
                                {
                                    name: "Priya Gurung",
                                    destination: "Sydney, Australia",
                                    image: "https://img.icons8.com/fluency/96/user-female-circle.png",
                                    text: "I was confused about which country to choose, but their counselors helped me understand all my options. Now I'm studying in Sydney with a scholarship!"
                                },
                                {
                                    name: "Anil Thapa",
                                    destination: "Melbourne, Australia",
                                    image: "https://img.icons8.com/fluency/96/user-male-circle.png",
                                    text: "From application to visa approval, everything was smooth. Their support didn't stop even after I reached Melbourne. Highly recommended!"
                                }
                            ].map((testimonial, idx) => (
                                <div key={idx} className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                                    <div className="flex items-center gap-4 mb-4">
                                        <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                                        <div>
                                            <h4 className="font-bold text-slate-900 dark:text-white">{testimonial.name}</h4>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.destination}</p>
                                        </div>
                                    </div>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed italic">
                                        "{testimonial.text}"
                                    </p>
                                    <div className="flex gap-1 mt-4">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 text-orange-500 fill-orange-500" />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* === FAQ SECTION === */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                Frequently Asked Questions
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 text-lg">
                                Quick answers to common questions about our services
                            </p>
                        </div>

                        <div className="space-y-4">
                            {[
                                {
                                    q: "Are the counseling sessions really free?",
                                    a: "Yes! Initial career counseling and consultation sessions are completely free with no obligation. We believe in helping students make informed decisions."
                                },
                                {
                                    q: "Do I need to pay anything upfront?",
                                    a: "We follow a transparent pricing model. You only pay for services you choose after understanding all costs. No hidden fees or surprises."
                                },
                                {
                                    q: "What is your visa success rate?",
                                    a: "We maintain a 98% visa success rate for Japan and Australia. This is achieved through meticulous documentation, proper guidance, and years of expertise."
                                },
                                {
                                    q: "Are the language classes mandatory?",
                                    a: "While not mandatory, we highly recommend attending our free JLPT/PTE classes as they significantly improve your chances of university admission and visa approval."
                                },
                                {
                                    q: "How long does the entire process take?",
                                    a: "From initial consultation to departure, the process typically takes 5-6 months, though this varies by country and intake season."
                                },
                                {
                                    q: "Do you provide support after I reach my destination?",
                                    a: "Absolutely! We provide post-arrival assistance including university enrollment help, residence card guidance, and continuous mentorship."
                                },
                                {
                                    q: "Can I choose universities on my own?",
                                    a: "Yes, but we strongly recommend consulting with our counselors who have deep knowledge of university requirements, acceptance rates, and which institutions match your profile best."
                                },
                                {
                                    q: "What if my visa gets rejected?",
                                    a: "While our success rate is very high, if rejection occurs, we analyze the reasons and guide you through reapplication or alternative options at no extra counseling cost."
                                }
                            ].map((faq, idx) => (
                                <details key={idx} className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                                    <summary className="p-6 cursor-pointer font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors flex justify-between items-center">
                                        <span>{faq.q}</span>
                                        <ArrowRight className="w-5 h-5 text-orange-600 group-open:rotate-90 transition-transform" />
                                    </summary>
                                    <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-700 pt-4">
                                        {faq.a}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* === CTA SECTION === */}
            <section className="py-20 bg-gradient-to-br from-orange-600 to-orange-700 text-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <img src="https://img.icons8.com/fluency/96/calendar-plus.png" alt="calendar" className="w-20 h-20 mx-auto mb-6 opacity-90" />

                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                            Ready to Start Your Journey?
                        </h2>

                        <p className="text-xl text-orange-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                            Book a free consultation with our expert counselors today. No obligations, just honest guidance for your study abroad dreams.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-orange-600 font-bold rounded-lg hover:bg-orange-50 transition-all shadow-xl text-lg"
                            >
                                <img src="https://img.icons8.com/fluency/24/calendar.png" alt="book" className="w-6 h-6" />
                                Book Free Consultation
                            </Link>
                            <a
                                href="tel:015320880"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-700 hover:bg-orange-800 text-white font-bold rounded-lg transition-all border-2 border-white/20 text-lg"
                            >
                                <img src="https://img.icons8.com/fluency/24/phone.png" alt="call" className="w-6 h-6" />
                                Call: 01-5320880
                            </a>
                        </div>

                        <div className="mt-8 text-orange-100 text-sm">
                            <p>Office Hours: Sunday - Friday, 9:00 AM - 6:00 PM</p>
                            <p className="mt-1">Walk-ins welcome at Bagbazar-28, Kathmandu</p>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
}

