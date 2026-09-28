"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Facebook, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { siteConfig } from "@/lib/constants";

const contactMethods = [
  { icon: MapPin, label: "Visit Our Office", value: siteConfig.contact.address, action: "Get Directions", href: "https://maps.google.com/?q=Bagbazar+Kathmandu+Nepal" },
  { icon: Phone, label: "Call Us", value: siteConfig.contact.phones.join(" / "), action: "Call Now", href: `tel:${siteConfig.contact.phones[0]}` },
  { icon: Mail, label: "Email Us", value: siteConfig.contact.email, action: "Send Email", href: `mailto:${siteConfig.contact.email}` },
  { icon: Clock, label: "Office Hours", value: siteConfig.contact.officeHours, action: null, href: null },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", country: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-80 h-80 bg-orange-500 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto text-center">
            <Badge className="mb-4 bg-orange-500/20 text-orange-300 border-orange-500/30">Contact Us</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Let's Start Your <span className="text-gradient">Journey Together</span></h1>
            <p className="text-xl text-slate-300">Ready to take the first step? Reach out for a free consultation. No pressure, no obligations — just honest guidance about your options.</p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="mb-4">Quick Assessment</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">Request Free Consultation</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8">Fill out this quick form and our counselors will reach out within 24 hours to discuss your study abroad options.</p>

              {isSubmitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Thank You!</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">We've received your inquiry. One of our counselors will contact you within 24 hours to schedule your free consultation.</p>
                  <p className="text-sm text-slate-500">Can't wait? Call us directly at <a href={`tel:${siteConfig.contact.phones[0]}`} className="text-orange-600 font-medium">{siteConfig.contact.phones[0]}</a></p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name *</label>
                      <Input name="name" value={formState.name} onChange={handleChange} placeholder="Your full name" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone Number *</label>
                      <Input name="phone" type="tel" value={formState.phone} onChange={handleChange} placeholder="98XXXXXXXX" required />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address *</label>
                    <Input name="email" type="email" value={formState.email} onChange={handleChange} placeholder="your@email.com" required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Preferred Destination *</label>
                    <Select name="country" value={formState.country} onChange={handleChange} required>
                      <option value="">Select a country</option>
                      <option value="japan">🇯🇵 Japan</option>
                      <option value="australia">🇦🇺 Australia</option>
                      <option value="canada">🇨🇦 Canada</option>
                      <option value="europe">🇪🇺 Europe (Germany, etc.)</option>
                      <option value="undecided">Not sure yet</option>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Tell Us About Your Goals</label>
                    <Textarea name="message" value={formState.message} onChange={handleChange} placeholder="Share your educational background, goals, and any questions you have..." rows={4} />
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>Submitting...</>
                    ) : (
                      <>Submit Inquiry <Send className="w-5 h-5" /></>
                    )}
                  </Button>

                  <p className="text-xs text-slate-500 text-center">By submitting, you agree to be contacted by our team. We respect your privacy and won't spam you.</p>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Badge className="mb-4">Get In Touch</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-8">Other Ways to Reach Us</h2>

              <div className="space-y-4 mb-10">
                {contactMethods.map((method, index) => (
                  <motion.div key={method.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center shrink-0">
                            <method.icon className="w-6 h-6 text-orange-600" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm text-slate-500 mb-1">{method.label}</div>
                            <div className="font-medium text-slate-900 dark:text-white">{method.value}</div>
                          </div>
                          {method.action && method.href && (
                            <a href={method.href} target={method.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                              <Button variant="outline" size="sm">{method.action}</Button>
                            </a>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="mb-10">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Connect With Us</h3>
                <div className="flex gap-4">
                  <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-xl flex items-center justify-center text-white transition-colors">
                    <Facebook className="w-6 h-6" />
                  </a>
                  <a href={`https://wa.me/977${siteConfig.contact.phones[1].replace(/-/g, "")}`} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-green-500 hover:bg-green-600 rounded-xl flex items-center justify-center text-white transition-colors">
                    <MessageCircle className="w-6 h-6" />
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden shadow-lg h-[300px]">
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

      {/* FAQ Teaser */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Have Questions?</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Check out our frequently asked questions or contact us directly.</p>
          <a href="/#faq"><Button variant="outline">View FAQ</Button></a>
        </div>
      </section>
    </>
  );
}
