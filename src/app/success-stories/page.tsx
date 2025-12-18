"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Star,
    MapPin,
    GraduationCap,
    Calendar,
    Award,
    TrendingUp,
    Users,
    CheckCircle2,
    ChevronRight,
    Filter,
    Search
} from "lucide-react";
import { motion } from "framer-motion";

export default function SuccessStoriesPage() {
    const [selectedCountry, setSelectedCountry] = useState("all");
    const [selectedYear, setSelectedYear] = useState("all");

    const successStories = [
        {
            id: 1,
            name: "Rajesh Sharma",
            image: "https://randomuser.me/api/portraits/men/32.jpg",
            country: "Japan",
            flag: "🇯🇵",
            university: "Tokyo University of Technology",
            course: "Computer Science",
            year: "2024",
            location: "Tokyo",
            testimonial: "Solution Spark made my dream of studying in Japan a reality. The free Japanese language classes were incredibly helpful, and their visa guidance was perfect. The counselors were patient and answered all my questions. Now I'm living my dream in Tokyo!",
            achievement: "JLPT N3 Certified",
            rating: 5,
            visaType: "Student Visa",
            processingTime: "3 months"
        },
        {
            id: 2,
            name: "Priya Gurung",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
            country: "Australia",
            flag: "🇦🇺",
            university: "University of Sydney",
            course: "Business Management",
            year: "2024",
            location: "Sydney",
            testimonial: "I was confused about which country to choose, but their counselors helped me understand all my options clearly. They guided me through the scholarship application and I got a 25% tuition waiver! The entire process was transparent and stress-free.",
            achievement: "25% Scholarship",
            rating: 5,
            visaType: "Student Visa",
            processingTime: "4 months"
        },
        {
            id: 3,
            name: "Anil Thapa",
            image: "https://randomuser.me/api/portraits/men/52.jpg",
            country: "Australia",
            flag: "🇦🇺",
            university: "RMIT University",
            course: "Civil Engineering",
            year: "2023",
            location: "Melbourne",
            testimonial: "From application to visa approval, everything was smooth and transparent. Their support didn't stop even after I reached Melbourne. They helped me find accommodation and guided me through the university enrollment process. Best consultancy in Kathmandu!",
            achievement: "Dean's List Student",
            rating: 5,
            visaType: "Student Visa",
            processingTime: "3.5 months"
        },
        {
            id: 4,
            name: "Sita Rai",
            image: "https://randomuser.me/api/portraits/women/65.jpg",
            country: "Japan",
            flag: "🇯🇵",
            university: "Osaka University",
            course: "Biotechnology",
            year: "2024",
            location: "Osaka",
            testimonial: "The team at Solution Spark is amazing! They helped me prepare for my interviews and the language test. I was nervous about moving to Japan, but their pre-departure orientation gave me confidence. Now I'm studying at one of Japan's top universities!",
            achievement: "Full Scholarship",
            rating: 5,
            visaType: "Student Visa",
            processingTime: "4 months"
        },
        {
            id: 5,
            name: "Bikash Shrestha",
            image: "https://randomuser.me/api/portraits/men/22.jpg",
            country: "Japan",
            flag: "🇯🇵",
            university: "Kyoto University",
            course: "International Relations",
            year: "2023",
            location: "Kyoto",
            testimonial: "I had a gap in my education and was worried about visa approval. The counselors at Solution Spark explained everything clearly and helped me build a strong application. Their expertise made all the difference. Highly recommended!",
            achievement: "First Attempt Approval",
            rating: 5,
            visaType: "Student Visa",
            processingTime: "3 months"
        },
        {
            id: 6,
            name: "Anjali Karki",
            image: "https://randomuser.me/api/portraits/women/28.jpg",
            country: "Australia",
            flag: "🇦🇺",
            university: "Monash University",
            course: "Public Health",
            year: "2024",
            location: "Melbourne",
            testimonial: "Solution Spark didn't just help me get admission; they helped me find the right career path. Their counselors took time to understand my goals and guided me accordingly. The PTE classes were excellent and helped me score 65+ easily!",
            achievement: "PTE 68 Score",
            rating: 5,
            visaType: "Student Visa",
            processingTime: "3.5 months"
        }
    ];

    const stats = [
        { icon: Users, value: "500+", label: "Students Placed", color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/30" },
        { icon: Award, value: "98%", label: "Visa Success", color: "text-blue-600", bg: "bg-blue-100 dark:bg-blue-900/30" },
        { icon: GraduationCap, value: "50+", label: "Universities", color: "text-orange-600", bg: "bg-orange-100 dark:bg-orange-900/30" },
        { icon: TrendingUp, value: "95%", label: "Student Satisfaction", color: "text-orange-600", bg: "bg-orange-100 dark:bg-orange-900/30" }
    ];

    const filteredStories = successStories.filter(story => {
        const countryMatch = selectedCountry === "all" || story.country === selectedCountry;
        const yearMatch = selectedYear === "all" || story.year === selectedYear;
        return countryMatch && yearMatch;
    });

    return (
        <main className="min-h-screen bg-white dark:bg-slate-950">

            {/* === HERO SECTION === */}
            <section className="relative py-20 lg:py-32 overflow-hidden bg-gradient-to-br from-orange-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
                {/* Background Effects */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-orange-100/30 to-transparent dark:from-orange-900/10 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-blue-100/30 to-transparent dark:from-blue-900/10 blur-3xl" />

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-orange-200/50 dark:border-orange-900/50 rounded-full shadow-lg mb-8">
                            <Star className="w-4 h-4 text-orange-600 fill-orange-600" />
                            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Real Success Stories from Real Students</span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
                            Dreams Realized, <br className="hidden md:block" />
                            <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Futures Built</span>
                        </h1>

                        {/* Subheading */}
                        <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 leading-relaxed mb-12 max-w-3xl mx-auto">
                            Read inspiring stories from students who achieved their study abroad dreams with our guidance and support.
                        </p>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {stats.map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                                    className="bg-white dark:bg-slate-900 p-6 rounded-2xl border-2 border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700 transition-all hover:shadow-xl"
                                >
                                    <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                                        <stat.icon className={`w-6 h-6 ${stat.color}`} />
                                    </div>
                                    <div className={`text-3xl font-black ${stat.color} mb-1`}>{stat.value}</div>
                                    <div className="text-sm font-medium text-slate-600 dark:text-slate-400">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* === FILTERS SECTION === */}
            <section className="py-12 bg-slate-50 dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 sticky top-16 z-40 backdrop-blur-lg bg-opacity-95 dark:bg-opacity-95">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                        {/* Search Bar */}
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search by name or university..."
                                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-orange-500 dark:focus:border-orange-500 focus:outline-none transition-colors text-slate-900 dark:text-white"
                            />
                        </div>

                        {/* Filters */}
                        <div className="flex items-center gap-4 w-full md:w-auto">
                            <div className="flex items-center gap-2">
                                <Filter className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                                <span className="text-sm font-semibold text-slate-600 dark:text-slate-400">Filter by:</span>
                            </div>

                            {/* Country Filter */}
                            <select
                                value={selectedCountry}
                                onChange={(e) => setSelectedCountry(e.target.value)}
                                className="px-4 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-orange-500 dark:focus:border-orange-500 focus:outline-none transition-colors text-slate-900 dark:text-white font-medium cursor-pointer"
                            >
                                <option value="all">All Countries</option>
                                <option value="Japan">🇯🇵 Japan</option>
                                <option value="Australia">🇦🇺 Australia</option>
                            </select>

                            {/* Year Filter */}
                            <select
                                value={selectedYear}
                                onChange={(e) => setSelectedYear(e.target.value)}
                                className="px-4 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg focus:border-orange-500 dark:focus:border-orange-500 focus:outline-none transition-colors text-slate-900 dark:text-white font-medium cursor-pointer"
                            >
                                <option value="all">All Years</option>
                                <option value="2024">2024</option>
                                <option value="2023">2023</option>
                            </select>
                        </div>
                    </div>

                    {/* Results Count */}
                    <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
                        Showing <span className="font-bold text-orange-600">{filteredStories.length}</span> success {filteredStories.length === 1 ? 'story' : 'stories'}
                    </div>
                </div>
            </section>

            {/* === SUCCESS STORIES GRID === */}
            <section className="py-20 bg-white dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
                        {filteredStories.map((story, idx) => (
                            <motion.div
                                key={story.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="group bg-slate-50 dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2"
                            >
                                {/* Header */}
                                <div className="p-8 pb-6">
                                    <div className="flex items-start gap-6 mb-6">
                                        {/* Avatar */}
                                        <div className="relative shrink-0">
                                            <img
                                                src={story.image}
                                                alt={story.name}
                                                className="w-20 h-20 rounded-2xl border-4 border-white dark:border-slate-800 shadow-lg object-cover"
                                            />
                                            <div className="absolute -bottom-2 -right-2 text-3xl">{story.flag}</div>
                                        </div>

                                        {/* Info */}
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{story.name}</h3>
                                            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 mb-3">
                                                <GraduationCap className="w-4 h-4" />
                                                <span className="font-semibold">{story.course}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                                <MapPin className="w-4 h-4" />
                                                <span>{story.university}, {story.location}</span>
                                            </div>
                                        </div>

                                        {/* Achievement Badge */}
                                        <div className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-full">
                                            <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-500" />
                                        </div>
                                    </div>

                                    {/* Rating */}
                                    <div className="flex items-center gap-2 mb-4">
                                        {[...Array(story.rating)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                                        ))}
                                        <span className="text-sm font-semibold text-slate-600 dark:text-slate-400 ml-2">
                                            {story.rating}.0 Rating
                                        </span>
                                    </div>

                                    {/* Testimonial */}
                                    <blockquote className="text-slate-700 dark:text-slate-300 leading-relaxed italic mb-6 line-clamp-4 group-hover:line-clamp-none transition-all">
                                        "{story.testimonial}"
                                    </blockquote>

                                    {/* Meta Info Pills */}
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-bold rounded-full border border-orange-200 dark:border-orange-800">
                                            {story.achievement}
                                        </span>
                                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold rounded-full border border-blue-200 dark:border-blue-800">
                                            {story.visaType}
                                        </span>
                                        <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-bold rounded-full border border-orange-200 dark:border-orange-800">
                                            {story.processingTime}
                                        </span>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="px-8 py-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                        <Calendar className="w-4 h-4" />
                                        <span>Batch of {story.year}</span>
                                    </div>
                                    <Link
                                        href={`/destinations/${story.country.toLowerCase()}`}
                                        className="inline-flex items-center gap-2 text-orange-600 font-bold text-sm hover:gap-3 transition-all"
                                    >
                                        Study in {story.country}
                                        <ChevronRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Load More (if needed) */}
                    {filteredStories.length >= 6 && (
                        <div className="text-center mt-16">
                            <button className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                                Load More Stories
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* === VIDEO TESTIMONIALS SECTION === */}
            <section className="py-20 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/20 rounded-full mb-6">
                            <span className="text-sm font-bold text-orange-600 uppercase tracking-wider">📹 Video Testimonials</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
                            Hear It From <br className="hidden md:block" />
                            <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Our Students</span>
                        </h2>

                        <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                            Watch video testimonials from students currently studying abroad
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            {
                                thumbnail: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800",
                                name: "Suresh Tamang",
                                location: "Tokyo, Japan",
                                duration: "3:45"
                            },
                            {
                                thumbnail: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800",
                                name: "Kritika Shrestha",
                                location: "Sydney, Australia",
                                duration: "4:12"
                            },
                            {
                                thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800",
                                name: "Binod Gurung",
                                location: "Melbourne, Australia",
                                duration: "2:58"
                            }
                        ].map((video, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl hover:-translate-y-2"
                            >
                                <div className="relative aspect-[9/16] md:aspect-video overflow-hidden">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                    {/* Play Button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                                            <div className="w-0 h-0 border-l-[16px] border-l-orange-600 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent ml-1"></div>
                                        </div>
                                    </div>

                                    {/* Duration Badge */}
                                    <div className="absolute top-4 right-4 px-3 py-1 bg-black/70 backdrop-blur-sm text-white text-xs font-bold rounded-full">
                                        {video.duration}
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <h4 className="text-xl font-bold text-white mb-1">{video.name}</h4>
                                    <p className="text-sm text-slate-300">{video.location}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Facebook Link */}
                    <div className="text-center mt-12">
                        <a
                            href="https://www.facebook.com/sltnspark"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg"
                        >
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                            View More on Facebook
                        </a>
                    </div>
                </div>
            </section>

            {/* === STATISTICS SHOWCASE === */}
            <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                }} />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {[
                                { value: "500+", label: "Students Placed", sublabel: "Across 10+ countries" },
                                { value: "98%", label: "Visa Approval", sublabel: "Industry leading rate" },
                                { value: "4.9/5", label: "Average Rating", sublabel: "From student reviews" },
                                { value: "10+", label: "Years Experience", sublabel: "Trusted since 2014" }
                            ].map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="text-center"
                                >
                                    <div className="text-5xl md:text-6xl font-black text-orange-500 mb-3">{stat.value}</div>
                                    <div className="text-lg font-bold text-white mb-1">{stat.label}</div>
                                    <div className="text-sm text-slate-400">{stat.sublabel}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* === CTA SECTION === */}
            <section className="py-24 bg-gradient-to-br from-orange-600 via-orange-500 to-orange-400 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-[float_15s_ease-in-out_infinite]" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-[float_20s_ease-in-out_infinite_5s]" />

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-4xl mx-auto text-center text-white"
                    >
                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                            Ready to Write Your <br className="hidden md:block" />
                            Own Success Story?
                        </h2>

                        <p className="text-xl md:text-2xl text-orange-100 mb-12 leading-relaxed font-light">
                            Join hundreds of successful students who achieved their study abroad dreams with us.
                            <span className="block mt-2 font-semibold">Start your journey today!</span>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center px-10 py-5 bg-white text-orange-600 font-black text-lg rounded-2xl shadow-2xl hover:shadow-white/30 hover:bg-orange-50 transition-all duration-300 hover:-translate-y-1"
                            >
                                Book Free Consultation
                                <ArrowRight className="ml-3 w-6 h-6" />
                            </Link>

                            <Link
                                href="/destinations"
                                className="inline-flex items-center justify-center px-10 py-5 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-black text-lg rounded-2xl hover:bg-white/20 transition-all duration-300"
                            >
                                Explore Destinations
                                <ChevronRight className="ml-3 w-6 h-6" />
                            </Link>
                        </div>

                        {/* Trust Indicators */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12 text-orange-100">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5" />
                                <span className="text-sm font-semibold">Free Counseling</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5" />
                                <span className="text-sm font-semibold">98% Success Rate</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5" />
                                <span className="text-sm font-semibold">Expert Guidance</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* === INSTAGRAM/SOCIAL FEED SECTION === */}
            <section className="py-20 bg-white dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/20 rounded-full mb-6">
                            <span className="text-sm font-bold text-blue-600 uppercase tracking-wider">📸 Follow Our Journey</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
                            Connect With Us
                        </h2>

                        <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                            Stay updated with the latest success stories, student experiences, and study abroad tips
                        </p>
                    </motion.div>

                    {/* Social Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto mb-12">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                            <motion.div
                                key={item}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: item * 0.05 }}
                                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
                            >
                                <img
                                    src={`https://images.unsplash.com/photo-${1520000000000 + item * 10000000}?q=80&w=400&auto=format&fit=crop`}
                                    alt={`Student ${item}`}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                                    <div className="flex items-center gap-2 text-sm font-semibold">
                                        <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                                        Student Success
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Social Links */}
                    <div className="flex flex-wrap justify-center gap-4">
                        <a
                            href="https://www.facebook.com/sltnspark"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg"
                        >
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                            Follow on Facebook
                        </a>
                        <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-xl hover:from-orange-700 hover:to-orange-600 transition-all shadow-lg"
                        >
                            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                            </svg>
                            Follow on Instagram
                        </a>
                    </div>
                </div>
            </section>

        </main>
    );
}
