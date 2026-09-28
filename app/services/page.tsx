"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Clock, Compass, BookOpen, FileText, Stamp, GraduationCap, Home, Shield, Award, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig, services, processSteps } from "@/lib/constants";

const serviceIcons: Record<string, React.ElementType> = { Compass, BookOpen, FileText, Stamp, GraduationCap, Home };

const whyChooseUs = [
  { icon: Shield, title: "98% Visa Success Rate", description: "One of the highest success rates in Nepal, backed by meticulous preparation and decade-long expertise." },
  { icon: Heart, title: "Free Japanese Classes", description: "Japan-bound students get complimentary JLPT/NAT preparation — a ¥100,000+ value at no extra cost." },
  { icon: Award, title: "Transparent Pricing", description: "No hidden fees, no surprise charges. You know exactly what you're paying for from day one." },
  { icon: Users, title: "Personalized Attention", description: "You're not just a file number. Every student gets dedicated counselor support throughout their journey." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-96 h-96 bg-orange-500 rounded-full blur-[150px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-orange-500/20 text-orange-300 border-orange-500/30">Our Services</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Everything You Need to <span className="text-gradient">Study Abroad</span></h1>
            <p className="text-xl text-slate-300">From your first consultation to settling into your new country — we provide comprehensive support at every step.</p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon] || Compass;
              return (
                <motion.div key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} id={service.id}>
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700">
                    <CardContent className="p-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{service.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">{service.description}</p>
                      <ul className="space-y-3">
                        {service.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                            <span className="text-slate-700 dark:text-slate-300">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Why Solution Spark?</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">What Sets Us Apart</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">10 years and 1,500+ successful placements have taught us what students really need.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <Card className="h-full text-center hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center mx-auto mb-5">
                      <item.icon className="w-8 h-8 text-orange-600" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{item.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">The Process</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">Your Journey in 6 Steps</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">We've simplified the complex study abroad process into clear, manageable steps.</p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {processSteps.map((step, index) => (
              <motion.div key={step.step} initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-xl shrink-0 shadow-lg shadow-orange-500/30">{step.step}</div>
                  {index < processSteps.length - 1 && <div className="w-0.5 h-full bg-orange-200 dark:bg-orange-800 mt-3" />}
                </div>
                <div className="pb-8 flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{step.title}</h3>
                    <span className="text-xs text-orange-600 bg-orange-100 dark:bg-orange-900/30 px-2 py-1 rounded-full flex items-center gap-1"><Clock className="w-3 h-3" />{step.duration}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500">
        <div className="container mx-auto px-4 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Begin?</h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">Book your free consultation today. No pressure, no obligations — just honest guidance about your options.</p>
            <Link href="/contact"><Button size="xl" className="bg-white text-orange-600 hover:bg-orange-50 shadow-xl">Start Your Journey <ArrowRight className="w-5 h-5" /></Button></Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
