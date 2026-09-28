"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Users, Award, Target, Heart, Lightbulb, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/constants";

const values = [
  { icon: Target, title: "Honest Guidance", description: "We tell you what you need to hear, not what you want to hear. If a plan won't work, we'll say so — and find one that will." },
  { icon: Heart, title: "Student First", description: "Your success is our success. We measure ourselves by your visa approvals, your graduations, and your career achievements." },
  { icon: Lightbulb, title: "Expertise Matters", description: "10 years of specialization in just 4 countries means we know every pathway, every requirement, every pitfall to avoid." },
  { icon: Shield, title: "Complete Transparency", description: "No hidden fees, no vague promises. You'll know exactly what you're paying for and what to expect at every step." },
];

const milestones = [
  { year: "2014", event: "Founded in Bagbazar", description: "Started with a focus on Japan, helping just 15 students in our first year" },
  { year: "2017", event: "Expanded to Australia", description: "Added Australian university partnerships, crossed 300 successful placements" },
  { year: "2019", event: "Canada & Europe Added", description: "Became a full-service consultancy covering 4 major destinations" },
  { year: "2021", event: "1,000 Students Milestone", description: "Celebrated our 1,000th successful visa approval during pandemic recovery" },
  { year: "2024", event: "1,500+ and Growing", description: "Now Nepal's trusted choice for Japan, Australia, Canada & Europe" },
];

const team = [
  { name: "Expert Counselors", count: "8+", description: "Destination specialists with firsthand study abroad experience" },
  { name: "Language Instructors", count: "5+", description: "Native and certified teachers for Japanese, English test prep" },
  { name: "Documentation Team", count: "4+", description: "Detail-oriented professionals ensuring error-free applications" },
  { name: "Support Staff", count: "6+", description: "Dedicated to making your experience smooth from start to finish" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-20 w-80 h-80 bg-orange-500 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-orange-500/20 text-orange-300 border-orange-500/30">About Us</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">10 Years of Turning <span className="text-gradient">Dreams Into Departures</span></h1>
            <p className="text-xl text-slate-300">We're not just another consultancy. We're the team that's been quietly building Nepal's most trusted pathway to international education since 2014.</p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="mb-4">Our Story</Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">Started Small, Stayed Focused</h2>
              <div className="space-y-5 text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>Solution Spark began in 2014 with a simple belief: Nepali students deserve better than generic advice and assembly-line processing.</p>
                <p>Our founders had seen too many students struggle with consultancies that promised everything and delivered confusion. They knew there had to be a better way — personalized guidance from people who actually understood the journey.</p>
                <p>We started with Japan because we knew it best. Then Australia. Then Canada and Europe. Each expansion came only when we were confident we could maintain the same quality of guidance.</p>
                <p className="font-medium text-slate-900 dark:text-white">Today, with {siteConfig.stats.studentsPlaced}+ successful placements and a {siteConfig.stats.visaSuccessRate}% visa success rate, we're proud to be one of Nepal's most trusted names in international education. But we're still the same team that believes every student deserves personal attention.</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2187&auto=format&fit=crop" alt="Team collaboration" width={600} height={500} className="w-full h-auto" />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-orange-500 text-white rounded-2xl p-6 shadow-xl">
                <div className="text-5xl font-bold">{siteConfig.stats.yearsExperience}+</div>
                <div className="text-orange-100">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Our Values</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">What We Believe In</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">These aren't just words on a wall. They're the principles that guide every decision we make.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div key={value.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center mx-auto mb-5">
                      <value.icon className="w-8 h-8 text-orange-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{value.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Our Journey</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">Milestones Along the Way</h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div key={milestone.year} initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-20 h-12 bg-orange-600 text-white rounded-xl flex items-center justify-center font-bold text-lg shrink-0 shadow-lg">{milestone.year}</div>
                  {index < milestones.length - 1 && <div className="w-0.5 h-full bg-orange-200 dark:bg-orange-800 mt-3" />}
                </div>
                <div className="pb-8 flex-1">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{milestone.event}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4 bg-orange-500/20 text-orange-300 border-orange-500/30">Our Team</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">The People Behind Your Success</h2>
            <p className="text-lg text-slate-400">A dedicated team of professionals committed to making your study abroad journey smooth and successful.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="text-center">
                <div className="text-5xl font-bold text-orange-500 mb-3">{member.count}</div>
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-slate-400 text-sm">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="mb-4">Visit Us</Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">Our Bagbazar Office</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">Located in the heart of Kathmandu's education hub, our office is easily accessible and always welcoming. Drop by for a free consultation — no appointment necessary.</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-orange-600 shrink-0 mt-1" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Address</div>
                    <div className="text-slate-600 dark:text-slate-400">{siteConfig.contact.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-orange-600 shrink-0 mt-1" />
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">Office Hours</div>
                    <div className="text-slate-600 dark:text-slate-400">{siteConfig.contact.officeHours}</div>
                  </div>
                </div>
              </div>

              <Link href="/contact"><Button size="lg">Get Directions <ArrowRight className="w-5 h-5" /></Button></Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="rounded-3xl overflow-hidden shadow-2xl h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.2714!2d85.3167!3d27.7041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190a74aa1f23%3A0x74ebef82ad0e5c15!2sBagbazar%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1703123456789!5m2!1sen!2snp"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500">
        <div className="container mx-auto px-4 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Meet Our Team?</h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">Come visit us in Bagbazar or schedule a call. We'd love to learn about your goals and show you what's possible.</p>
            <Link href="/contact"><Button size="xl" className="bg-white text-orange-600 hover:bg-orange-50 shadow-xl">Start Your Journey <ArrowRight className="w-5 h-5" /></Button></Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
