"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Quote, GraduationCap, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials, siteConfig } from "@/lib/constants";

const featuredStories = [
  {
    id: 1,
    name: "Aarav Sharma",
    from: "Kathmandu",
    destination: "Tokyo, Japan",
    university: "Tokyo International University",
    course: "Business Management",
    year: "2024",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    story: "I still remember walking into Solution Spark's office with nothing but a dream and a lot of questions. The counselors didn't just give me generic advice — they assessed my profile, understood my financial situation, and created a realistic plan. The free Japanese classes were a game-changer. I arrived in Tokyo already able to communicate, which made everything so much easier. Today, I'm not just studying — I'm thriving. I have a part-time job, I've made friends from around the world, and I'm building the future I always wanted.",
    highlight: "Free Japanese classes included",
  },
  {
    id: 2,
    name: "Priya Adhikari",
    from: "Pokhara",
    destination: "Melbourne, Australia",
    university: "Deakin University",
    course: "Information Technology",
    year: "2024",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    story: "Australia seemed like an impossible dream — the costs, the visa process, everything felt overwhelming. But Solution Spark broke it down into manageable steps. They helped me with my GTE statement, guided me through the financial documentation, and even connected me with alumni who shared their experiences. The best part? They helped me find a partial scholarship I didn't even know I qualified for. Now I'm in Melbourne, working part-time in tech while completing my degree. It's everything I hoped for and more.",
    highlight: "Secured partial scholarship",
  },
  {
    id: 3,
    name: "Rohan Tamang",
    from: "Chitwan",
    destination: "Osaka, Japan",
    university: "Osaka Language Academy",
    course: "Japanese Language → Engineering",
    year: "2023",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    story: "My family wasn't sure about sending me to Japan. They'd heard stories about consultancies that take money and disappear. Solution Spark was different. They were transparent about costs from day one, they explained every step, and they even invited my parents for a meeting to address their concerns. The JLPT preparation was excellent — I passed N3 within a year of arriving. Now I'm enrolled in an engineering program and working towards my dream of designing cars in Japan.",
    highlight: "Passed JLPT N3 in first year",
  },
  {
    id: 4,
    name: "Sita Gurung",
    from: "Butwal",
    destination: "Toronto, Canada",
    university: "Seneca College",
    course: "Healthcare Management",
    year: "2024",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    story: "I wanted to immigrate, not just study. Solution Spark understood that. They didn't just help me get into a college — they helped me choose a program with strong PR pathways, explained the Express Entry system, and gave me a long-term roadmap. The SDS process was smooth, and I got my visa in just 4 weeks. Now I'm in Canada, one step closer to permanent residency. This isn't just education; it's the beginning of a new life.",
    highlight: "Visa in 4 weeks via SDS",
  },
];

export default function SuccessStoriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute bottom-0 left-20 w-96 h-96 bg-orange-500 rounded-full blur-[150px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-orange-500/20 text-orange-300 border-orange-500/30">Success Stories</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Real Students, <span className="text-gradient">Real Journeys</span></h1>
            <p className="text-xl text-slate-300">These aren't just testimonials. These are the stories of students who took a chance, worked hard, and achieved their dreams. Many started exactly where you are now.</p>
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-10 bg-slate-900 border-y border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-500">{siteConfig.stats.studentsPlaced}+</div>
              <div className="text-slate-400">Students Placed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500">{siteConfig.stats.visaSuccessRate}%</div>
              <div className="text-slate-400">Visa Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500">{siteConfig.stats.countriesServed}</div>
              <div className="text-slate-400">Countries</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-500">{siteConfig.stats.partnerInstitutions}+</div>
              <div className="text-slate-400">Partner Institutions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Featured Stories</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">In Their Own Words</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Extended stories from students who made the journey and want to share their experience with you.</p>
          </motion.div>

          <div className="space-y-12">
            {featuredStories.map((story, index) => (
              <motion.div key={story.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className={`grid lg:grid-cols-3 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                      {/* Image & Info Side */}
                      <div className={`bg-slate-50 dark:bg-slate-900 p-8 flex flex-col justify-center ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                        <div className="text-center">
                          <Image src={story.image} alt={story.name} width={120} height={120} className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-4 border-orange-500" />
                          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">{story.name}</h3>
                          <div className="flex items-center justify-center gap-2 text-slate-500 mb-4">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">From {story.from}</span>
                          </div>
                          
                          <div className="space-y-2 text-sm">
                            <div className="flex items-center justify-center gap-2 text-orange-600">
                              <GraduationCap className="w-4 h-4" />
                              <span>{story.course}</span>
                            </div>
                            <div className="font-medium text-slate-900 dark:text-white">{story.university}</div>
                            <div className="text-slate-500">{story.destination}</div>
                          </div>

                          <Badge className="mt-4">{story.highlight}</Badge>
                        </div>
                      </div>

                      {/* Story Side */}
                      <div className={`lg:col-span-2 p-8 lg:p-12 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                        <Quote className="w-12 h-12 text-orange-200 dark:text-orange-800 mb-6" />
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">{story.story}</p>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (<Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Testimonials Grid */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">More Voices</Badge>
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">What Students Say</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div key={testimonial.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />))}
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed italic">"{testimonial.quote}"</p>
                    <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <Image src={testimonial.image} alt={testimonial.name} width={48} height={48} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white">{testimonial.name}</div>
                        <div className="text-sm text-orange-600">{testimonial.destination}</div>
                        <div className="text-xs text-slate-500">{testimonial.course}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500">
        <div className="container mx-auto px-4 text-center text-white">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Your Story Could Be Next</h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">Join {siteConfig.stats.studentsPlaced}+ students who turned their dreams into reality with Solution Spark. Your journey starts with a single conversation.</p>
            <Link href="/contact"><Button size="xl" className="bg-white text-orange-600 hover:bg-orange-50 shadow-xl">Start Your Story <ArrowRight className="w-5 h-5" /></Button></Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
