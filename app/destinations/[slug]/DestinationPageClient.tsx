"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Clock, DollarSign, Briefcase, GraduationCap, FileText, Calendar, Globe, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Destination } from "@/lib/destinations";
import { siteConfig } from "@/lib/constants";

export default function DestinationPageClient({ destination }: { destination: Destination }) {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[550px] flex items-end">
        <Image src={destination.heroImage} alt={destination.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/70 to-transparent" />
        <div className="container mx-auto px-4 pb-16 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-7xl">{destination.flag}</span>
              <Badge className="bg-white/20 text-white border-0 text-sm px-4 py-1">{destination.tagline}</Badge>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-4">Study in {destination.name}</h1>
            <p className="text-xl text-slate-200 max-w-3xl leading-relaxed">{destination.fullDescription}</p>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats Bar */}
      <section className="py-6 bg-slate-900 border-b border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-orange-500">{destination.visaSuccessRate}%</div>
              <div className="text-sm text-slate-400">Visa Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500">{destination.processingTime}</div>
              <div className="text-sm text-slate-400">Processing Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500">{destination.intakes.length}</div>
              <div className="text-sm text-slate-400">Intakes per Year</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-500">{destination.workRights.split(" ")[0]}</div>
              <div className="text-sm text-slate-400">Work Hours/Week</div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights & Programs */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Key Highlights */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="mb-4">Why {destination.name}?</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-8">Key Benefits</h2>
              <div className="grid gap-4">
                {destination.highlights.map((highlight, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                    <Check className="w-6 h-6 text-emerald-500 shrink-0" />
                    <span className="font-medium text-slate-900 dark:text-white">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Popular Programs */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="mb-4">Programs</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-8">Popular Courses</h2>
              <div className="grid grid-cols-2 gap-4">
                {destination.popularPrograms.map((program, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-5 bg-orange-50 dark:bg-orange-900/20 rounded-xl border border-orange-200 dark:border-orange-800">
                    <GraduationCap className="w-6 h-6 text-orange-600 mb-3" />
                    <span className="font-medium text-slate-900 dark:text-white">{program}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Requirements, Costs, Intakes */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Important Details</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white">Everything You Need to Know</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Requirements */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3"><FileText className="w-6 h-6 text-orange-600" />Requirements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {destination.requirements.map((req, i) => (
                    <div key={i} className="border-b border-slate-100 dark:border-slate-800 pb-4 last:border-0 last:pb-0">
                      <div className="text-xs text-orange-600 uppercase tracking-wider mb-1">{req.category}</div>
                      <div className="font-medium text-slate-900 dark:text-white">{req.details}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Costs */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3"><DollarSign className="w-6 h-6 text-orange-600" />Estimated Costs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {destination.costs.map((cost, i) => (
                    <div key={i} className="border-b border-slate-100 dark:border-slate-800 pb-4 last:border-0 last:pb-0">
                      <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">{cost.item}</div>
                      <div className="font-bold text-lg text-slate-900 dark:text-white">{cost.amount}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Intakes & Work Rights */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3"><Calendar className="w-6 h-6 text-orange-600" />Intakes & Work</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-3">Available Intakes</div>
                    <div className="flex flex-wrap gap-2">
                      {destination.intakes.map((intake, i) => (
                        <Badge key={i} variant="secondary" className="text-sm">{intake.name} ({intake.months})</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2"><Briefcase className="w-4 h-4" />Work Rights</div>
                    <div className="font-medium text-slate-900 dark:text-white text-sm">{destination.workRights}</div>
                  </div>
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2"><TrendingUp className="w-4 h-4" />PR Pathway</div>
                    <div className="font-medium text-slate-900 dark:text-white text-sm">{destination.pathwayToPR}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us for This Destination */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Solution Spark Advantage</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">Why Choose Us for {destination.name}?</h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {destination.whyChoose.map((reason, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-4 p-5 bg-slate-50 dark:bg-slate-900 rounded-xl">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold shrink-0">{i + 1}</div>
                <p className="text-slate-700 dark:text-slate-300 pt-1">{reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500">
        <div className="container mx-auto px-4 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Study in {destination.name}?</h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">Start with a free consultation. We'll assess your profile and create a personalized roadmap for your journey to {destination.name}.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact"><Button size="xl" className="bg-white text-orange-600 hover:bg-orange-50 shadow-xl">Apply for {destination.name} <ArrowRight className="w-5 h-5" /></Button></Link>
              <a href={`tel:${siteConfig.contact.phones[0]}`}><Button size="xl" variant="outline" className="border-white/40 text-white hover:bg-white/10">Call Us: {siteConfig.contact.phones[0]}</Button></a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
