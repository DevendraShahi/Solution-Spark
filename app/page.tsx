"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight, Star, Phone, Sparkles, ChevronRight, Check,
  Compass, BookOpen, FileText, Stamp, GraduationCap, Home,
  MapPin, Clock, Zap, Award, Shield, Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig, services, testimonials, faqs, processSteps } from "@/lib/constants";
import { destinations } from "@/lib/destinations";

const serviceIcons: Record<string, React.ElementType> = {
  Compass, BookOpen, FileText, Stamp, GraduationCap, Home,
};

export default function HomePage() {
  return (
    <>
      {/* ========== HERO SECTION ========== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500 rounded-full blur-[128px] animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500 rounded-full blur-[128px] animate-pulse" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full mb-8">
              <Zap className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-orange-300">{siteConfig.currentIntake} Intake — Applications Now Open</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              Ignite Your
              <span className="block mt-2 bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent">Global Future</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-xl lg:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto mb-10">
              From our office in Bagbazar to universities across <span className="text-white font-semibold">Japan, Australia, Canada & Europe</span> — we turn your study abroad dreams into departure dates.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/contact"><Button size="xl" className="w-full sm:w-auto text-lg">Start Free Consultation <ArrowRight className="w-5 h-5" /></Button></Link>
              <a href={`tel:${siteConfig.contact.phones[0]}`}><Button size="xl" variant="outline" className="w-full sm:w-auto text-lg border-slate-600 text-white hover:bg-white/10"><Phone className="w-5 h-5" />{siteConfig.contact.phones[0]}</Button></a>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {[
                { value: `${siteConfig.stats.visaSuccessRate}%`, label: "Visa Success Rate" },
                { value: `${siteConfig.stats.studentsPlaced}+`, label: "Students Placed" },
                { value: `${siteConfig.stats.yearsExperience}+`, label: "Years Experience" },
                { value: `${siteConfig.stats.partnerInstitutions}+`, label: "Partner Institutions" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== DESTINATIONS SECTION ========== */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Study Destinations</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">Where Will Your Journey Take You?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Four incredible destinations, each with unique opportunities. We specialize in these countries because we know them inside out.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.map((dest, index) => (
              <motion.div key={dest.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <Link href={`/destinations/${dest.slug}`} className="block group">
                  <Card className="h-full overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                    <div className="relative h-56 overflow-hidden">
                      <Image src={dest.cardImage} alt={dest.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                      <div className="absolute top-4 left-4"><span className="text-4xl drop-shadow-lg">{dest.flag}</span></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-2xl font-bold text-white mb-1">{dest.name}</h3>
                        <p className="text-sm text-slate-300">{dest.tagline}</p>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">{dest.shortDescription}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                          <span className="text-sm font-medium text-emerald-600">{dest.visaSuccessRate}% Success</span>
                        </div>
                        <ChevronRight className="w-5 h-5 text-orange-500 transition-transform group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHY SOLUTION SPARK ========== */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="mb-4">Why Solution Spark?</Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">Not Just Another Consultancy</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">After 10 years and 1,500+ successful placements, we've learned what actually matters: honest guidance, thorough preparation, and support that doesn't end at the airport.</p>

              <div className="space-y-6">
                {[
                  { icon: Shield, title: "98% Visa Success Rate", desc: "Our meticulous preparation shows in our results. We don't take shortcuts." },
                  { icon: Heart, title: "Free Japanese Classes", desc: "Japan-bound? Your language training is on us. A ¥100,000+ value, free." },
                  { icon: Award, title: "Transparent Pricing", desc: "No surprise fees. Know exactly what you're paying for before you commit." },
                  { icon: Compass, title: "Personal Attention", desc: "You're not a file number. Every student gets dedicated counselor support." },
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-4">
                    <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white mb-1">{item.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop" alt="Students collaborating" width={600} height={500} className="w-full h-auto" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-xl border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center"><MapPin className="w-7 h-7 text-white" /></div>
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Visit Us</div>
                    <div className="text-sm text-slate-500">Bagbazar, Kathmandu</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== SERVICES SECTION ========== */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Our Services</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">End-to-End Support</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">From your first "Is this possible?" to your "I'm finally here!" — we handle everything in between.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon] || Compass;
              return (
                <motion.div key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 border-slate-200 dark:border-slate-800 hover:border-orange-300 dark:hover:border-orange-700">
                    <CardContent className="p-7">
                      <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-5 shadow-lg shadow-orange-500/20">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{service.title}</h3>
                      <p className="text-slate-600 dark:text-slate-400 mb-5 text-sm leading-relaxed">{service.description}</p>
                      <ul className="space-y-2">
                        {service.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/services"><Button size="lg" variant="outline">View All Services <ArrowRight className="w-5 h-5" /></Button></Link>
          </div>
        </div>
      </section>

      {/* ========== PROCESS SECTION ========== */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500 rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="secondary" className="mb-4 bg-orange-500/20 text-orange-300 border-orange-500/30">The Process</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Your Journey, Simplified</h2>
            <p className="text-lg text-slate-400">We've streamlined the complex into six clear steps. You focus on preparation; we handle the paperwork.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <motion.div key={step.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <div className="bg-slate-800/50 backdrop-blur border border-slate-700 rounded-2xl p-6 h-full hover:border-orange-500/50 transition-colors">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-xl font-bold mb-4">{step.step}</div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-slate-400 text-sm mb-4">{step.description}</p>
                  <div className="flex items-center gap-2 text-xs text-orange-400"><Clock className="w-4 h-4" />{step.duration}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS SECTION ========== */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Student Stories</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">Real Students, Real Results</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Don't just take our word for it. Hear from students who started where you are now.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 6).map((testimonial, index) => (
              <motion.div key={testimonial.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />))}
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mb-6 text-sm leading-relaxed italic">"{testimonial.quote}"</p>
                    <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <Image src={testimonial.image} alt={testimonial.name} width={48} height={48} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">{testimonial.name}</div>
                        <div className="text-sm text-orange-600">{testimonial.destination}</div>
                        <div className="text-xs text-slate-500">{testimonial.course}, {testimonial.year}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/success-stories"><Button size="lg">Read More Stories <ArrowRight className="w-5 h-5" /></Button></Link>
          </div>
        </div>
      </section>

      {/* ========== FAQ SECTION ========== */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">FAQ</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">Questions? We've Got Answers</h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.details key={index} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-slate-900 dark:text-white hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                  <span className="pr-4">{faq.question}</span>
                  <ChevronRight className="w-5 h-5 text-orange-500 transition-transform group-open:rotate-90 shrink-0" />
                </summary>
                <div className="px-6 pb-6 text-slate-600 dark:text-slate-400 leading-relaxed">{faq.answer}</div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA SECTION ========== */}
      <section className="py-24 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white rounded-full blur-[200px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur rounded-3xl mb-8">
              <Sparkles className="w-10 h-10" />
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold mb-6">Your Future Starts With a Conversation</h2>
            <p className="text-xl text-orange-100 mb-10 max-w-2xl mx-auto">Book a free, no-pressure consultation. We'll assess your profile, answer your questions, and show you exactly what's possible.</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/contact"><Button size="xl" className="bg-white text-orange-600 hover:bg-orange-50 shadow-xl w-full sm:w-auto">Book Free Consultation <ArrowRight className="w-5 h-5" /></Button></Link>
              <a href={`tel:${siteConfig.contact.phones[1]}`}><Button size="xl" variant="outline" className="border-white/40 text-white hover:bg-white/10 w-full sm:w-auto"><Phone className="w-5 h-5" />WhatsApp: {siteConfig.contact.phones[1]}</Button></a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 text-orange-100">
              {["No Consultation Fees", "98% Visa Success", "Free Language Classes", "10+ Years Experience"].map((item, i) => (
                <div key={i} className="flex items-center gap-2"><Check className="w-5 h-5" /><span className="text-sm font-medium">{item}</span></div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
