"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronRight, Clock, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { destinations } from "@/lib/destinations";

export default function DestinationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-orange-500 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-amber-500 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-orange-500/20 text-orange-300 border-orange-500/30">Study Destinations</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Choose Your <span className="text-gradient">Dream Destination</span></h1>
            <p className="text-xl text-slate-300">Four incredible countries, each offering unique opportunities for education, career growth, and life experiences. We specialize in these destinations because we know them inside out.</p>
          </motion.div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {destinations.map((dest, index) => (
              <motion.div key={dest.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  {/* Image Side */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <Link href={`/destinations/${dest.slug}`} className="block group">
                      <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                        <Image src={dest.heroImage} alt={dest.name} width={700} height={500} className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent" />
                        <div className="absolute bottom-6 left-6 right-6">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-5xl">{dest.flag}</span>
                            <Badge className="bg-white/20 backdrop-blur text-white border-0">{dest.visaSuccessRate}% Visa Success</Badge>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* Content Side */}
                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <Badge className="mb-4">{dest.tagline}</Badge>
                    <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">Study in {dest.name}</h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">{dest.shortDescription}</p>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {dest.highlights.slice(0, 4).map((highlight, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="w-5 h-5 text-emerald-500 shrink-0" />
                          <span className="text-sm text-slate-700 dark:text-slate-300">{highlight}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-4 mb-8">
                      <div className="bg-slate-100 dark:bg-slate-800 rounded-xl px-5 py-3">
                        <div className="text-xs text-slate-500 mb-1">Processing Time</div>
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2"><Clock className="w-4 h-4 text-orange-500" />{dest.processingTime}</div>
                      </div>
                      <div className="bg-slate-100 dark:bg-slate-800 rounded-xl px-5 py-3">
                        <div className="text-xs text-slate-500 mb-1">Intakes</div>
                        <div className="font-bold text-slate-900 dark:text-white">{dest.intakes.map(i => i.name).join(", ")}</div>
                      </div>
                      <div className="bg-slate-100 dark:bg-slate-800 rounded-xl px-5 py-3">
                        <div className="text-xs text-slate-500 mb-1">Work Rights</div>
                        <div className="font-bold text-slate-900 dark:text-white">{dest.workRights.split(",")[0]}</div>
                      </div>
                    </div>

                    <Link href={`/destinations/${dest.slug}`}>
                      <Button size="lg">
                        Explore {dest.name}
                        <ArrowRight className="w-5 h-5" />
                      </Button>
                    </Link>
                  </div>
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
            <Globe className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Not Sure Which Country is Right for You?</h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">Our expert counselors can help you choose the perfect destination based on your goals, budget, and career aspirations.</p>
            <Link href="/contact"><Button size="xl" className="bg-white text-orange-600 hover:bg-orange-50 shadow-xl">Get Free Guidance <ArrowRight className="w-5 h-5" /></Button></Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
