"use client";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  GraduationCap,
  BookOpen,
  Plane,
  Users,
  Star,
  TrendingUp,
  Award,
  Shield,
  Phone,
  Sparkles,
  ChevronRight
} from "lucide-react";
import { useLanguage } from "@/components/providers";
import { motion } from "framer-motion";

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen overflow-x-hidden bg-white dark:bg-slate-950">

      {/* === PREMIUM HERO SECTION === */}
      <section className="relative pt-24 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
        {/* Premium Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900" />
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-gradient-radial from-orange-100/30 to-transparent dark:from-orange-900/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-gradient-radial from-blue-100/30 to-transparent dark:from-blue-900/10 blur-3xl" />

        {/* Floating Orbs */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-orange-400/20 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite_2s]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 space-y-8"
            >
              {/* Trust Badge */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-orange-200/50 dark:border-orange-900/50 rounded-full shadow-lg shadow-orange-500/10">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                </div>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  🎓 Trusted by 1,300+ Students
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">4.9/5</span>
                </div>
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.08] tracking-tight">
                Your Gateway to
                <span className="block mt-2 bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                  Global Education
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl font-light">
                Expert guidance for Nepali students aspiring to study in <span className="font-semibold text-slate-900 dark:text-white">Japan, Australia & beyond</span>. From counseling to visa success.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/contact"
                  className="group relative inline-flex items-center justify-center px-8 py-5 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold rounded-2xl overflow-hidden shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get Free Consultation
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-700 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>

                <Link
                  href="/destinations"
                  className="inline-flex items-center justify-center px-8 py-5 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:border-orange-500 dark:hover:border-orange-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300 shadow-lg"
                >
                  Explore Destinations
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Link>
              </div>

              {/* Social Proof Strip */}
              <div className="flex flex-wrap items-center gap-8 pt-8 border-t-2 border-slate-200 dark:border-slate-800">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-white dark:border-slate-950 overflow-hidden shadow-lg">
                      <img
                        src={`https://randomuser.me/api/portraits/${i % 2 === 0 ? 'men' : 'women'}/${i * 8}.jpg`}
                        alt="student"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                  <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Rated <span className="text-slate-900 dark:text-white">Excellent</span> by students
                  </p>
                </div>
              </div>

              {/* Key Stats */}
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div>
                  <div className="text-4xl font-black text-orange-600 mb-1">98%</div>
                  <div className="text-sm font-medium text-slate-600 dark:text-slate-400">Visa Success</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-orange-600 mb-1">10+</div>
                  <div className="text-sm font-medium text-slate-600 dark:text-slate-400">Years Exp.</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-orange-600 mb-1">1.3K+</div>
                  <div className="text-sm font-medium text-slate-600 dark:text-slate-400">Students</div>
                </div>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full lg:w-1/2 relative"
            >
              <div className="relative">
                {/* Main Image */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/20 dark:shadow-black/40">
                  <img
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
                    alt="Students"
                    className="w-full h-auto aspect-[4/3] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Floating Success Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="absolute -bottom-8 -left-8 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 backdrop-blur-xl max-w-[280px]"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                      <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-slate-900 dark:text-white">500+</div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">COE Approvals</div>
                    </div>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    April 2026 intake now open for Japan & Australia
                  </div>
                </motion.div>

                {/* Floating Rating Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="absolute -top-6 -right-6 bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 backdrop-blur-xl"
                >
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">4.9/5 Rating</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">From 200+ reviews</div>
                </motion.div>

                {/* Background Decoration */}
                <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-orange-500/20 to-blue-500/20 rounded-3xl blur-3xl" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* === TRUST INDICATORS STRIP === */}
      <section className="py-12 bg-slate-100 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 opacity-60 dark:opacity-40">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-slate-600" />
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Government Registered</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-slate-600" />
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">JALSAN Member</span>
            </div>
            <div className="flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-slate-600" />
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">98% Success Rate</span>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-slate-600" />
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">10+ Years Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* === PREMIUM SERVICES SECTION === */}
      <section className="py-28 bg-white dark:bg-slate-950 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-[0.02]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center max-w-4xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/20 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-orange-600" />
                <span className="text-sm font-bold text-orange-600 uppercase tracking-wider">Complete Solutions</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
                Everything You Need to <br className="hidden md:block" />
                <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Study Abroad</span>
              </h2>

              <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl mx-auto">
                From initial counseling to post-arrival support, we provide comprehensive services to ensure your study abroad success.
              </p>
            </motion.div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                icon: Globe,
                iconBg: "from-blue-500 to-blue-600",
                iconShadow: "shadow-blue-500/30",
                title: "Free Career Counseling",
                desc: "Expert guidance to choose the right country, university, and course based on your academic profile and career goals.",
                features: ["Profile Evaluation", "Country Selection", "Course Guidance"]
              },
              {
                icon: Users,
                iconBg: "from-blue-500 to-blue-600",
                iconShadow: "shadow-blue-500/30",
                title: "Visa Processing",
                desc: "Complete visa application support with 98% success rate. We handle documentation, preparation, and submission.",
                features: ["Document Prep", "COE Processing", "98% Success"]
              },
              {
                icon: BookOpen,
                iconBg: "from-orange-500 to-orange-600",
                iconShadow: "shadow-orange-500/30",
                title: "Language Classes",
                desc: "Free Japanese (JLPT/NAT) and English (PTE/IELTS) test preparation courses with experienced instructors.",
                features: ["JLPT N5-N3", "PTE/IELTS", "Free Classes"]
              },
              {
                icon: GraduationCap,
                iconBg: "from-orange-500 to-orange-600",
                iconShadow: "shadow-orange-500/30",
                title: "University Applications",
                desc: "End-to-end application assistance including university selection, SOP writing, and document preparation.",
                features: ["SOP Guidance", "LOR Support", "Application Track"]
              },
              {
                icon: Plane,
                iconBg: "from-blue-500 to-blue-600",
                iconShadow: "shadow-blue-500/30",
                title: "Pre-Departure Support",
                desc: "Comprehensive orientation covering accommodation, culture, banking, and everything you need before departure.",
                features: ["Orientation", "Travel Tips", "Cultural Brief"]
              },
              {
                icon: CheckCircle2,
                iconBg: "from-orange-500 to-orange-600",
                iconShadow: "shadow-orange-500/30",
                title: "Post-Arrival Assistance",
                desc: "Ongoing support after you reach your destination including enrollment help and settling-in guidance.",
                features: ["Enrollment Help", "Residence Card", "24/7 Support"]
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-white dark:bg-slate-900 p-8 rounded-3xl border-2 border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10 hover:-translate-y-2"
              >
                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${service.iconBg} rounded-2xl flex items-center justify-center mb-6 shadow-xl ${service.iconShadow} group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {service.desc}
                </p>

                {/* Features List */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, i) => (
                    <span key={i} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-full">
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/5 group-hover:to-transparent transition-all duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </div>

          {/* View All Services CTA */}
          <div className="text-center mt-16">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* === PREMIUM DESTINATIONS SECTION === */}
      <section className="py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950 relative">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/20 rounded-full mb-6">
                <Globe className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-bold text-blue-600 uppercase tracking-wider">Popular Destinations</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
                Study at World's Top Universities
              </h2>

              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                We specialize in placing Nepali students in prestigious universities across Japan, Australia, and other leading study destinations.
              </p>
            </motion.div>

            <Link
              href="/destinations"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white font-bold rounded-xl hover:border-orange-500 dark:hover:border-orange-500 transition-all shadow-lg"
            >
              View All Countries
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Destinations Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Japan Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href="/destinations/japan"
                className="group relative block rounded-3xl overflow-hidden shadow-2xl"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=2070"
                    alt="Japan"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-5xl">🇯🇵</span>
                    <div>
                      <h3 className="text-4xl font-black text-white mb-1">Japan</h3>
                      <p className="text-orange-400 font-semibold">April/July/October Intakes</p>
                    </div>
                  </div>

                  <p className="text-slate-200 text-lg mb-6 leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    Study in the land of rising sun with affordable tuition, part-time work opportunities, and cutting-edge technology programs.
                  </p>

                  {/* Features Pills */}
                  <div className="flex flex-wrap gap-2 mb-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                    {["Free Language Classes", "Part-time Work", "Low Tuition"].map((feature, i) => (
                      <span key={i} className="px-4 py-2 bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-semibold rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="inline-flex items-center gap-2 text-orange-400 font-bold text-lg">
                    Explore Japan
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>

                {/* Premium Badge */}
                <div className="absolute top-6 right-6 px-4 py-2 bg-orange-600 text-white text-sm font-bold rounded-full shadow-lg">
                  Most Popular
                </div>
              </Link>
            </motion.div>

            {/* Australia Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link
                href="/destinations/australia"
                className="group relative block rounded-3xl overflow-hidden shadow-2xl"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1523482580672-01e6f283a05d?q=80&w=2000"
                    alt="Australia"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-5xl">🇦🇺</span>
                    <div>
                      <h3 className="text-4xl font-black text-white mb-1">Australia</h3>
                      <p className="text-orange-400 font-semibold">Feb/July/November Intakes</p>
                    </div>
                  </div>

                  <p className="text-slate-200 text-lg mb-6 leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    World-class universities, multicultural environment, and clear pathways to permanent residency for skilled graduates.
                  </p>

                  {/* Features Pills */}
                  <div className="flex flex-wrap gap-2 mb-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                    {["PR Pathway", "Work Rights", "Top Universities"].map((feature, i) => (
                      <span key={i} className="px-4 py-2 bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-semibold rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="inline-flex items-center gap-2 text-orange-400 font-bold text-lg">
                    Explore Australia
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>

                {/* Premium Badge */}
                <div className="absolute top-6 right-6 px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-full shadow-lg">
                  PR Pathway
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* === WHY CHOOSE US SECTION === */}
      <section className="py-28 bg-white dark:bg-slate-950 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-700 to-transparent" />

        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/20 rounded-full mb-6">
              <Award className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-bold text-orange-600 uppercase tracking-wider">Why Students Trust Us</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
              Your Success is <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Our Mission</span>
            </h2>

            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
              Over a decade of excellence in helping Nepali students achieve their study abroad dreams.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {[
              {
                icon: Award,
                stat: "10+",
                label: "Years Experience",
                desc: "A decade of trusted service in study abroad consulting",
                accentColor: "orange",
                borderColor: "border-orange-200 dark:border-orange-900",
                iconBg: "bg-orange-100 dark:bg-orange-900/30",
                iconColor: "text-orange-600",
                statColor: "text-orange-600 dark:text-orange-500",
                glowColor: "shadow-orange-500/10"
              },
              {
                icon: CheckCircle2,
                stat: "98%",
                label: "Visa Success Rate",
                desc: "Industry-leading approval rate for student visas",
                accentColor: "blue",
                borderColor: "border-blue-200 dark:border-blue-900",
                iconBg: "bg-blue-100 dark:bg-blue-900/30",
                iconColor: "text-blue-600",
                statColor: "text-blue-600 dark:text-blue-500",
                glowColor: "shadow-blue-500/10"
              },
              {
                icon: Users,
                stat: "1,300+",
                label: "Happy Students",
                desc: "Successfully placed in top universities worldwide",
                accentColor: "blue",
                borderColor: "border-blue-200 dark:border-blue-900",
                iconBg: "bg-blue-100 dark:bg-blue-900/30",
                iconColor: "text-blue-600",
                statColor: "text-blue-600 dark:text-blue-500",
                glowColor: "shadow-blue-500/10"
              },
              {
                icon: Globe,
                stat: "700+",
                label: "Partner Universities",
                desc: "Direct partnerships with institutions globally",
                accentColor: "orange",
                borderColor: "border-orange-200 dark:border-orange-900",
                iconBg: "bg-orange-100 dark:bg-orange-900/30",
                iconColor: "text-orange-600",
                statColor: "text-orange-600 dark:text-orange-500",
                glowColor: "shadow-orange-500/10"
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group relative bg-white dark:bg-slate-900 p-8 rounded-3xl border-2 ${item.borderColor} hover:border-${item.accentColor}-400 dark:hover:border-${item.accentColor}-700 transition-all duration-300 hover:shadow-2xl ${item.glowColor} hover:-translate-y-2`}
              >
                {/* Icon */}
                <div className={`w-16 h-16 ${item.iconBg} rounded-2xl flex items-center justify-center mb-6 ${item.iconColor} group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <item.icon className="w-8 h-8" strokeWidth={2.5} />
                </div>

                {/* Stat */}
                <div className={`text-5xl font-black mb-3 ${item.statColor}`}>
                  {item.stat}
                </div>

                {/* Label */}
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 leading-tight">
                  {item.label}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>

                {/* Top Right Accent */}
                <div className={`absolute top-0 right-0 w-24 h-24 ${item.iconBg} rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
              </motion.div>
            ))}
          </div>

          {/* Additional Trust Badges */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Shield,
                text: "Government Registered",
                subtext: "Licensed & Verified"
              },
              {
                icon: Award,
                text: "JALSAN Member",
                subtext: "Industry Standard"
              },
              {
                icon: TrendingUp,
                text: "High Success Rate",
                subtext: "Proven Results"
              },
              {
                icon: Sparkles,
                text: "Quality Service",
                subtext: "Since 2014"
              }
            ].map((badge, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="flex flex-col items-center p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700 transition-all hover:shadow-lg"
              >
                <badge.icon className="w-8 h-8 text-orange-600 mb-3" />
                <h4 className="font-bold text-slate-900 dark:text-white text-center text-sm mb-1">
                  {badge.text}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                  {badge.subtext}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* === TESTIMONIALS SECTION === */}
      <section className="py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/20 rounded-full mb-6">
              <Star className="w-4 h-4 text-orange-600 fill-orange-600" />
              <span className="text-sm font-bold text-orange-600 uppercase tracking-wider">Student Success Stories</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
              Real Stories from <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">Real Students</span>
            </h2>

            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
              Don't just take our word for it. Hear from students who achieved their dreams with our guidance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                name: "Rajesh Sharma",
                location: "Tokyo, Japan",
                avatar: "https://randomuser.me/api/portraits/men/32.jpg",
                text: "Solution Spark made my dream of studying in Japan a reality. The free Japanese classes were incredibly helpful, and their visa guidance was perfect. Now I'm studying at a top university in Tokyo!",
                rating: 5,
                course: "Computer Science"
              },
              {
                name: "Priya Gurung",
                location: "Sydney, Australia",
                avatar: "https://randomuser.me/api/portraits/women/44.jpg",
                text: "I was confused about which country to choose, but their counselors helped me understand all my options clearly. Now I'm studying in Sydney with a scholarship. Highly recommend!",
                rating: 5,
                course: "Business Management"
              },
              {
                name: "Anil Thapa",
                location: "Melbourne, Australia",
                avatar: "https://randomuser.me/api/portraits/men/52.jpg",
                text: "From application to visa approval, everything was smooth and transparent. Their support didn't stop even after I reached Melbourne. Best consultancy in Kathmandu!",
                rating: 5,
                course: "Engineering"
              }
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl border-2 border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700 transition-all hover:-translate-y-2"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Student Info */}
                <div className="flex items-center gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full border-2 border-orange-500"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{testimonial.name}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{testimonial.course}</p>
                    <p className="text-xs text-orange-600 font-semibold">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* More Reviews Link */}
          <div className="text-center mt-12">
            <Link
              href="/success-stories"
              className="inline-flex items-center gap-2 text-orange-600 font-bold hover:gap-3 transition-all"
            >
              Read More Success Stories
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* === PREMIUM CTA SECTION === */}
      <section className="relative py-32 overflow-hidden">
        {/* Premium Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-orange-500 to-yellow-500" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAgMTBjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6TTEwIDM0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDEwYzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0xMyAxM2MtMi4yMSAwLTQtMS43OS00LTRzMS43OS00IDQtNCA0IDEuNzkgNCA0LTEuNzkgNC00IDR6bTEzIDBjLTIuMjEgMC00LTEuNzktNC00czEuNzktNCA0LTQgNCAxLjc5IDQgNC0xLjc5IDQtNCA0eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />

        {/* Animated Blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-[float_15s_ease-in-out_infinite]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-[float_20s_ease-in-out_infinite_5s]" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto text-center text-white"
          >
            {/* Premium Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl border-2 border-white/30 mb-8 shadow-2xl">
              <Sparkles className="w-10 h-10 text-white" />
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
              Ready to Start Your <br className="hidden md:block" />
              Study Abroad Journey?
            </h2>

            <p className="text-xl md:text-2xl text-orange-100 mb-12 leading-relaxed max-w-3xl mx-auto font-light">
              Book a free consultation with our expert counselors today.
              <span className="font-semibold block mt-2">April 2026 intake applications are now open!</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center px-10 py-5 bg-white text-orange-600 font-black text-lg rounded-2xl shadow-2xl hover:shadow-white/30 hover:bg-orange-50 transition-all duration-300 hover:-translate-y-1"
              >
                Book Free Consultation
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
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
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-orange-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm font-semibold">No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm font-semibold">98% Visa Success</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm font-semibold">Free Language Classes</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* === PREMIUM FAQ SECTION === */}
      <section className="py-28 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 dark:bg-purple-900/20 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-bold text-purple-600 uppercase tracking-wider">Common Questions</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
              Got Questions? <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">We've Got Answers</span>
            </h2>

            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
              Everything you need to know about studying abroad with Solution Spark
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                q: "Are the counseling sessions really free?",
                a: "Yes! Initial career counseling and consultation sessions are completely free with no obligation. We believe in helping students make informed decisions before committing to any services."
              },
              {
                q: "What is your visa success rate?",
                a: "We maintain a 98% visa success rate for Japan and Australia. This is achieved through meticulous documentation, proper guidance, expert interview preparation, and over 10 years of experience in the field."
              },
              {
                q: "Do you provide language classes?",
                a: "Yes! We offer FREE Japanese language classes (JLPT N5-N3, NAT) and English test preparation (PTE, IELTS) for all our students. These classes are conducted by experienced instructors and greatly improve admission chances."
              },
              {
                q: "How long does the entire process take?",
                a: "From initial consultation to departure, the process typically takes 5-6 months. However, this varies based on the country, intake season, and individual circumstances. We help expedite the process wherever possible."
              },
              {
                q: "Do you provide support after I reach my destination?",
                a: "Absolutely! We provide comprehensive post-arrival assistance including university enrollment help, residence card guidance, part-time job search tips, and continuous mentorship throughout your study period."
              },
              {
                q: "What are your service charges?",
                a: "Our pricing is completely transparent with no hidden fees. Charges vary based on the services you choose. Contact us for a detailed breakdown. Initial consultation is always free, and we offer flexible payment plans."
              }
            ].map((faq, idx) => (
              <motion.details
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group bg-slate-50 dark:bg-slate-900 rounded-2xl border-2 border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700 transition-all overflow-hidden"
              >
                <summary className="p-6 cursor-pointer font-bold text-lg text-slate-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-500 transition-colors flex justify-between items-center">
                  <span>{faq.q}</span>
                  <ChevronRight className="w-6 h-6 text-orange-600 group-open:rotate-90 transition-transform shrink-0 ml-4" />
                </summary>
                <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-800 pt-4">
                  {faq.a}
                </div>
              </motion.details>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-600 dark:text-slate-400 mb-4">Still have questions?</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-orange-600 font-bold hover:gap-3 transition-all"
            >
              Contact Us Directly
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
