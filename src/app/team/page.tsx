"use client";
import React from "react";
import Link from "next/link";
import {
    ArrowRight,
    Mail,
    Phone,
    Linkedin,
    Award,
    Users,
    Briefcase,
    GraduationCap,
    Target,
    Heart,
    TrendingUp,
    Shield,
    Sparkles,
    CheckCircle2,
    Globe,
    BookOpen,
    Quote,
    Star,
    Calendar,
    MapPin,
    ExternalLink,
    ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";

export default function TeamPage() {

    const teamMembers = [
        {
            id: 1,
            name: "Ramesh Adhikari",
            role: "Founder & CEO",
            image: "https://randomuser.me/api/portraits/men/75.jpg",
            bio: "10+ years of experience in international education consulting. Expert in Japanese university placements.",
            specialization: "Japan Study Programs",
            email: "ramesh@sltnspark.com",
            phone: "+977 9851248324",
            linkedin: "#",
            achievements: ["500+ Students Placed", "98% Visa Success", "JALSAN Certified"],
            languages: ["English", "Nepali", "Japanese"]
        },
        {
            id: 2,
            name: "Sita Sharma",
            role: "Director of Counseling",
            image: "https://randomuser.me/api/portraits/women/68.jpg",
            bio: "Specializes in career counseling and course selection. Helped 300+ students find their perfect university match.",
            specialization: "Career Guidance",
            email: "sita@sltnspark.com",
            phone: "+977 9851248325",
            linkedin: "#",
            achievements: ["MA in Counseling", "300+ Counseling Sessions", "Career Coach"],
            languages: ["English", "Nepali", "Hindi"]
        },
        {
            id: 3,
            name: "Prakash Thapa",
            role: "Visa Processing Manager",
            image: "https://randomuser.me/api/portraits/men/32.jpg",
            bio: "Expert in visa documentation and processing. 8 years of experience with 99% approval rate.",
            specialization: "Visa & Documentation",
            email: "prakash@sltnspark.com",
            phone: "+977 9851248326",
            linkedin: "#",
            achievements: ["99% Approval Rate", "8 Years Experience", "Documentation Expert"],
            languages: ["English", "Nepali"]
        },
        {
            id: 4,
            name: "Anjali Gurung",
            role: "Australia Programs Head",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
            bio: "Masters from University of Sydney. Specializes in Australian university applications and PR pathways.",
            specialization: "Australia Study Programs",
            email: "anjali@sltnspark.com",
            phone: "+977 9851248327",
            linkedin: "#",
            achievements: ["Sydney University Graduate", "200+ Placements", "PR Guidance Expert"],
            languages: ["English", "Nepali"]
        },
        {
            id: 5,
            name: "Deepak Rai",
            role: "Language Training Coordinator",
            image: "https://randomuser.me/api/portraits/men/52.jpg",
            bio: "JLPT N1 certified. Conducts free Japanese and English language classes for students.",
            specialization: "JLPT & PTE Training",
            email: "deepak@sltnspark.com",
            phone: "+977 9851248328",
            linkedin: "#",
            achievements: ["JLPT N1 Certified", "PTE Expert", "5+ Years Teaching"],
            languages: ["English", "Nepali", "Japanese"]
        },
        {
            id: 6,
            name: "Kritika Shrestha",
            role: "Student Support Manager",
            image: "https://randomuser.me/api/portraits/women/28.jpg",
            bio: "Handles pre-departure and post-arrival support. Ensures smooth transition for students.",
            specialization: "Student Welfare",
            email: "kritika@sltnspark.com",
            phone: "+977 9851248329",
            linkedin: "#",
            achievements: ["400+ Students Supported", "24/7 Support", "Crisis Management"],
            languages: ["English", "Nepali", "Hindi"]
        }
    ];

    const values = [
        {
            icon: Heart,
            title: "Student-First Approach",
            description: "Every decision we make prioritizes student success and well-being.",
            color: "text-orange-600",
            bg: "bg-orange-100 dark:bg-orange-900/30"
        },
        {
            icon: Shield,
            title: "Integrity & Honesty",
            description: "Transparent counseling with no false promises or hidden fees.",
            color: "text-blue-600",
            bg: "bg-blue-100 dark:bg-blue-900/30"
        },
        {
            icon: Target,
            title: "Excellence in Service",
            description: "We strive for perfection in every aspect of our service delivery.",
            color: "text-blue-600",
            bg: "bg-blue-100 dark:bg-blue-900/30"
        },
        {
            icon: Users,
            title: "Community Building",
            description: "Creating a supportive network of students, alumni, and partners.",
            color: "text-orange-600",
            bg: "bg-orange-100 dark:bg-orange-900/30"
        }
    ];



    const chairmanMessage = {
        name: "Bimal Raj Giri",
        title: "Chairman & Founder",
        image: "/img/chairman.jpg",
        quote: "Education is the most powerful weapon which you can use to change the world.",
        message: `For over a decade, Solution Spark has been more than just a consultancy - we've been a bridge connecting Nepali students to global opportunities. Our journey began with a simple belief: every student deserves access to quality education, regardless of their background.

Seeing our students succeed internationally and contribute to Nepal's development fills me with immense pride. We're not just processing applications; we're shaping futures and building global citizens.

As we move forward, our commitment remains unwavering: to provide honest guidance, personalized support, and transform dreams into reality.`,
        experience: "25+ Years",
        studentsHelped: "2000+",
        signature: "Bimal Raj Giri"
    };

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
                            <Users className="w-4 h-4 text-orange-600" />
                            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Meet Our Expert Team</span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight tracking-tight">
                            The People Behind <br className="hidden md:block" />
                            <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Your Success</span>
                        </h1>

                        {/* Subheading */}
                        <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 leading-relaxed mb-12 max-w-3xl mx-auto">
                            Meet the dedicated professionals who work tirelessly to turn your study abroad dreams into reality.
                        </p>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { icon: Users, value: "12+", label: "Team Members" },
                                { icon: Award, value: "10+", label: "Years Experience" },
                                { icon: GraduationCap, value: "500+", label: "Students Guided" },
                                { icon: TrendingUp, value: "98%", label: "Success Rate" }
                            ].map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                                    className="bg-white dark:bg-slate-900 p-6 rounded-2xl border-2 border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700 transition-all"
                                >
                                    <stat.icon className="w-8 h-8 text-orange-600 mx-auto mb-3" />
                                    <div className="text-3xl font-black text-orange-600 mb-1">{stat.value}</div>
                                    <div className="text-sm font-medium text-slate-600 dark:text-slate-400">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* === CHAIRMAN'S MESSAGE SECTION === */}
            <section className="py-20 bg-gradient-to-b from-white to-slate-50 dark:from-slate-950 dark:to-slate-900">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center max-w-3xl mx-auto mb-16"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/20 rounded-full mb-6">
                                <Quote className="w-4 h-4 text-orange-600" />
                                <span className="text-sm font-bold text-orange-600 uppercase tracking-wider">Leadership Message</span>
                            </div>

                            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
                                Voice from the <br className="hidden md:block" />
                                <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Chairman</span>
                            </h2>
                        </motion.div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                            {/* Chairman Image */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                    <img
                                        src={'img/chairman.jpg'}
                                        alt={chairmanMessage.name}
                                        className="w-full h-auto aspect-[4/5] object-cover"
                                    />
                                    {/* Decorative Frame */}
                                    <div className="absolute inset-0 border-8 border-transparent hover:border-orange-500/20 transition-all duration-500 rounded-3xl" />
                                </div>

                                {/* Floating Stats */}
                                <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-orange-600 to-orange-700 text-white p-6 rounded-2xl shadow-2xl z-10">
                                    <div className="text-4xl font-black mb-1">{chairmanMessage.experience}</div>
                                    <div className="text-sm font-semibold">Experience</div>
                                </div>

                                <div className="absolute -top-6 -left-6 bg-gradient-to-br from-blue-600 to-blue-500 text-white p-6 rounded-2xl shadow-2xl z-10">
                                    <div className="text-4xl font-black mb-1">{chairmanMessage.studentsHelped}</div>
                                    <div className="text-sm font-semibold">Students</div>
                                </div>
                            </motion.div>

                            {/* Chairman Message */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                {/* Quote Icon */}
                                <div className="absolute -top-10 -left-10 text-orange-200 dark:text-orange-900/30">
                                    <Quote className="w-24 h-24" strokeWidth={0.5} />
                                </div>

                                {/* Name & Title */}
                                <div className="mb-8">
                                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                                        {chairmanMessage.name}
                                    </h3>
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-0.5 bg-orange-600"></div>
                                        <span className="text-lg font-semibold text-orange-600 dark:text-orange-500">
                                            {chairmanMessage.title}
                                        </span>
                                    </div>
                                </div>

                                {/* Highlighted Quote */}
                                <div className="relative mb-8">
                                    <div className="absolute -left-4 top-1/2 -translate-y-1/2">
                                        <Quote className="w-8 h-8 text-orange-600" fill="currentColor" />
                                    </div>
                                    <blockquote className="text-xl italic text-slate-700 dark:text-slate-300 pl-8 border-l-4 border-orange-500 py-2">
                                        "{chairmanMessage.quote}"
                                    </blockquote>
                                </div>

                                {/* Message */}
                                <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                                    {chairmanMessage.message.split('\n\n').map((paragraph, idx) => (
                                        <p key={idx}>{paragraph}</p>
                                    ))}
                                </div>

                                {/* Signature */}
                                <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800">
                                    <div className="flex flex-col items-end">
                                        <div className="text-xl font-bold text-slate-900 dark:text-white">
                                            {chairmanMessage.signature}
                                        </div>
                                        <div className="text-sm text-slate-500 dark:text-slate-400">
                                            Chairman, Solution Spark Education
                                        </div>
                                    </div>
                                </div>

                                {/* Achievements */}
                                <div className="mt-8 grid grid-cols-2 gap-4">
                                    {[
                                        { icon: Award, label: "Education Pioneer", value: "Since 1995" },
                                        { icon: Globe, label: "Global Network", value: "50+ Countries" },
                                        { icon: Users, label: "Team Leaders", value: "15+ Mentored" },
                                        { icon: Star, label: "Industry Awards", value: "10+ Received" }
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900 rounded-xl">
                                            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                                                <item.icon className="w-5 h-5 text-orange-600" />
                                            </div>
                                            <div>
                                                <div className="text-xs text-slate-500 dark:text-slate-400">{item.label}</div>
                                                <div className="font-bold text-slate-900 dark:text-white">{item.value}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* === OUR STORY SECTION === */}
            <section className="py-20 bg-white dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                            {/* Left: Image */}
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative"
                            >
                                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
                                        alt="Our Team"
                                        className="w-full h-auto aspect-[4/3] object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                </div>

                                {/* Floating Badge */}
                                <div className="absolute -bottom-6 -right-6 bg-orange-600 text-white p-6 rounded-2xl shadow-2xl">
                                    <div className="text-4xl font-black mb-1">10+</div>
                                    <div className="text-sm font-semibold">Years of Excellence</div>
                                </div>
                            </motion.div>

                            {/* Right: Content */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/20 rounded-full mb-6">
                                    <Sparkles className="w-4 h-4 text-orange-600" />
                                    <span className="text-sm font-bold text-orange-600 uppercase tracking-wider">Our Story</span>
                                </div>

                                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
                                    A Decade of Transforming Lives
                                </h2>

                                <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed text-lg">
                                    <p>
                                        Founded in 2014 in the heart of Bagbazar, Kathmandu, <span className="font-bold text-slate-900 dark:text-white">Solution Spark Education Consultancy</span> began with a simple yet powerful vision: to make quality international education accessible to every Nepali student.
                                    </p>

                                    <p>
                                        What started as a small office with just two counselors has grown into a trusted name in study abroad consulting, helping over <span className="font-bold text-orange-600">1,300+ students</span> achieve their dreams of studying in Japan, Australia, and beyond.
                                    </p>

                                    <p>
                                        Our team of experienced counselors, visa experts, and language trainers work together to provide comprehensive support at every step of your journey—from initial consultation to post-arrival assistance.
                                    </p>
                                </div>

                                <div className="mt-8 flex flex-wrap gap-4">
                                    <Link
                                        href="/contact"
                                        className="inline-flex items-center gap-2 px-8 py-4 bg-orange-600 text-white font-bold rounded-xl hover:bg-orange-700 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                                    >
                                        Meet Our Team
                                        <ArrowRight className="w-5 h-5" />
                                    </Link>
                                    <Link
                                        href="/success-stories"
                                        className="inline-flex items-center gap-2 px-8 py-4 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-bold rounded-xl hover:border-orange-500 transition-all"
                                    >
                                        Success Stories
                                    </Link>
                                </div>
                            </motion.div>

                        </div>
                    </div>
                </div>
            </section>

            {/* === OUR VALUES SECTION === */}
            <section className="py-20 bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl" />

                <div className="container mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-full shadow-sm mb-6 border border-slate-100 dark:border-slate-800">
                            <Heart className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Our DNA</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
                            Core Values That <br className="hidden md:block" />
                            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">Guide Us</span>
                        </h2>

                        <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                            Principles that define who we are and how we serve our students everyday.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
                        {values.map((value, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="group bg-white dark:bg-slate-900/50 backdrop-blur-xl p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 transition-all hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-2 relative overflow-hidden"
                            >
                                <div className={`absolute top-0 right-0 w-32 h-32 ${value.bg} rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-50 transition-opacity`} />

                                <div className={`w-14 h-14 ${value.bg} rounded-2xl flex items-center justify-center mb-6 ${value.color} group-hover:scale-110 transition-transform duration-300`}>
                                    <value.icon className="w-7 h-7" strokeWidth={2} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                                    {value.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* === TEAM MEMBERS SECTION === */}
            <section className="py-28 bg-white dark:bg-slate-950">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center max-w-3xl mx-auto mb-20"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 dark:bg-orange-900/10 rounded-full mb-6 border border-orange-100 dark:border-orange-900/20">
                            <Users className="w-4 h-4 text-orange-600" />
                            <span className="text-sm font-bold text-orange-600 uppercase tracking-wider">Our Expert Team</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
                            Meet the Experts Who Will <br className="hidden md:block" />
                            <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Guide Your Journey</span>
                        </h2>

                        <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                            Our diverse team brings decades of combined experience in international education consulting.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {teamMembers.map((member, idx) => (
                            <motion.div
                                key={member.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                                className="group relative"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-blue-100 dark:from-orange-900/20 dark:to-blue-900/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-500" />

                                <div className="relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 transition-all hover:shadow-xl hover:-translate-y-1">
                                    {/* Image Container */}
                                    <div className="relative h-80 overflow-hidden">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                            <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                                            <p className="text-orange-300 font-medium text-sm mb-4">{member.role}</p>

                                            <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                                <a href={`mailto:${member.email}`} className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-orange-500 transition-colors">
                                                    <Mail className="w-4 h-4" />
                                                </a>
                                                <a href={`tel:${member.phone}`} className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-orange-500 transition-colors">
                                                    <Phone className="w-4 h-4" />
                                                </a>
                                                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/20 backdrop-blur-md rounded-full hover:bg-orange-500 transition-colors">
                                                    <Linkedin className="w-4 h-4" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="p-6">
                                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                                            {member.bio}
                                        </p>

                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                                                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center shrink-0">
                                                    <Target className="w-4 h-4 text-blue-600" />
                                                </div>
                                                <div>
                                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Specialization</div>
                                                    <div className="text-sm font-semibold text-slate-900 dark:text-white">{member.specialization}</div>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="flex flex-wrap gap-2">
                                                    {member.achievements.slice(0, 2).map((achievement, i) => (
                                                        <span key={i} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 text-[10px] font-bold rounded-full border border-blue-100 dark:border-blue-800">
                                                            {achievement}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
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
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl border-2 border-white/30 mb-8 shadow-2xl">
                            <Users className="w-10 h-10 text-white" />
                        </div>

                        <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                            Ready to Start Your <br className="hidden md:block" />
                            Study Abroad Journey?
                        </h2>

                        <p className="text-xl md:text-2xl text-orange-100 mb-12 leading-relaxed font-light">
                            Our expert team is here to guide you every step of the way.
                            <span className="block mt-2 font-semibold">Book a free consultation today!</span>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center px-10 py-5 bg-white text-orange-600 font-black text-lg rounded-2xl shadow-2xl hover:shadow-white/30 hover:bg-orange-50 transition-all duration-300 hover:-translate-y-1"
                            >
                                Book Consultation
                                <ArrowRight className="ml-3 w-6 h-6" />
                            </Link>

                            <a
                                href="tel:015320880"
                                className="inline-flex items-center justify-center px-10 py-5 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-black text-lg rounded-2xl hover:bg-white/20 transition-all duration-300"
                            >
                                <Phone className="mr-3 w-6 h-6" />
                                Call: 01-5320880
                            </a>
                        </div>

                        {/* Trust Indicators */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12 text-orange-100">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5" />
                                <span className="text-sm font-semibold">Expert Counselors</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5" />
                                <span className="text-sm font-semibold">98% Success Rate</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5" />
                                <span className="text-sm font-semibold">10+ Years Experience</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* === CONTACT INFO STRIP === */}
            <section className="py-12 bg-slate-900 text-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                            <div>
                                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                                    <Phone className="w-5 h-5 text-orange-500" />
                                    <h3 className="font-bold">Call Us</h3>
                                </div>
                                <p className="text-slate-400">01-5320880, 01-4220880</p>
                                <p className="text-slate-400">+977 9851248324</p>
                            </div>
                            <div>
                                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                                    <Mail className="w-5 h-5 text-orange-500" />
                                    <h3 className="font-bold">Email Us</h3>
                                </div>
                                <p className="text-slate-400">sltnspark@gmail.com</p>
                            </div>
                            <div>
                                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                                    <Globe className="w-5 h-5 text-orange-500" />
                                    <h3 className="font-bold">Visit Us</h3>
                                </div>
                                <p className="text-slate-400">Bagbazar-28, Siddartha Marg</p>
                                <p className="text-slate-400">Kathmandu, Nepal</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
}