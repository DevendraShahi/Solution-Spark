"use client";

import React from "react";
import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="w-18 h-18 bg-white-600 rounded-lg flex items-center justify-center p-2">
                                <img
                                    src={" /img/icon.png"}
                                    alt="Solution Spark"
                                    className="w-full h-full"
                                />
                            </div>
                            <div className="leading-tight">
                                <h3 className="text-lg font-bold text-white font-display tracking-wide">SOLUTION SPARK</h3>
                                <p className="text-[10px] text-slate-400 tracking-wider font-semibold uppercase">Education Consultancy</p>
                            </div>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                            Your trusted partner for studying abroad in Japan, Australia, and beyond. Making global education accessible since 2014.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="https://www.facebook.com/sltnspark"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-slate-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-all duration-300 border border-slate-700 hover:border-orange-500"
                                aria-label="Facebook"
                            >
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a
                                href="#"
                                className="w-10 h-10 bg-slate-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-all duration-300 border border-slate-700 hover:border-orange-500"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-base font-display tracking-wide">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/" className="hover:text-orange-400 transition-colors inline-block transform hover:translate-x-1 duration-200">Home</Link></li>
                            <li><Link href="/about" className="hover:text-orange-400 transition-colors inline-block transform hover:translate-x-1 duration-200">About Us</Link></li>
                            <li><Link href="/team" className="hover:text-orange-400 transition-colors inline-block transform hover:translate-x-1 duration-200">Our Team</Link></li>
                            <li><Link href="/services" className="hover:text-orange-400 transition-colors inline-block transform hover:translate-x-1 duration-200">Our Services</Link></li>
                            <li><Link href="/success-stories" className="hover:text-orange-400 transition-colors inline-block transform hover:translate-x-1 duration-200">Success Stories</Link></li>
                            <li><Link href="/contact" className="hover:text-orange-400 transition-colors inline-block transform hover:translate-x-1 duration-200">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Destinations */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-base font-display tracking-wide">Study Destinations</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/destinations/japan" className="hover:text-orange-400 transition-colors inline-block transform hover:translate-x-1 duration-200">Study in Japan</Link></li>
                            <li><Link href="/destinations/australia" className="hover:text-orange-400 transition-colors inline-block transform hover:translate-x-1 duration-200">Study in Australia</Link></li>
                            <li><Link href="/destinations/canada" className="hover:text-orange-400 transition-colors inline-block transform hover:translate-x-1 duration-200">Study in Canada</Link></li>
                            <li><Link href="/destinations/europe" className="hover:text-orange-400 transition-colors inline-block transform hover:translate-x-1 duration-200">Study in Europe</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-bold mb-6 text-base font-display tracking-wide">Get in Touch</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3 group">
                                <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5 group-hover:text-orange-400 transition-colors" />
                                <span className="group-hover:text-slate-200 transition-colors">Bagbazar-28, Siddartha Marg<br />Kathmandu, Nepal</span>
                            </li>
                            <li className="flex items-center gap-3 group">
                                <Phone className="w-5 h-5 text-orange-500 shrink-0 group-hover:text-orange-400 transition-colors" />
                                <div className="flex flex-col">
                                    <a href="tel:015320880" className="hover:text-orange-400 transition-colors">01-5320880</a>
                                    <a href="tel:9851248324" className="hover:text-orange-400 transition-colors">9851248324</a>
                                </div>
                            </li>
                            <li className="flex items-center gap-3 group">
                                <Mail className="w-5 h-5 text-orange-500 shrink-0 group-hover:text-orange-400 transition-colors" />
                                <a href="mailto:sltnspark@gmail.com" className="hover:text-orange-400 transition-colors">
                                    sltnspark@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} Solution Spark Education Consultancy. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-orange-400 transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-orange-400 transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
