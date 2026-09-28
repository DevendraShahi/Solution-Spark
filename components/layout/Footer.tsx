"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Phone, Mail, MapPin, Facebook, MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/constants";
import { destinations } from "@/lib/destinations";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl text-white">Solution</span>
                <span className="font-bold text-xl text-orange-500"> Spark</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">{siteConfig.description}</p>
            <div className="flex gap-3">
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={`https://wa.me/977${siteConfig.contact.phones[1].replace(/-/g, "")}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-400 hover:text-orange-400 transition-colors text-sm flex items-center gap-1 group">
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-bold text-lg mb-6">Study Destinations</h4>
            <ul className="space-y-3">
              {destinations.map((dest) => (
                <li key={dest.id}>
                  <Link href={`/destinations/${dest.slug}`} className="text-slate-400 hover:text-orange-400 transition-colors text-sm flex items-center gap-2">
                    <span>{dest.flag}</span>
                    Study in {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${siteConfig.contact.phones[0]}`} className="flex items-start gap-3 text-slate-400 hover:text-orange-400 transition-colors">
                  <Phone className="w-5 h-5 mt-0.5 shrink-0" />
                  <div className="text-sm">
                    <div>{siteConfig.contact.phones[0]}</div>
                    <div>{siteConfig.contact.phones[1]}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 text-slate-400 hover:text-orange-400 transition-colors text-sm">
                  <Mail className="w-5 h-5 shrink-0" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin className="w-5 h-5 mt-0.5 shrink-0" />
                {siteConfig.contact.address}
              </li>
            </ul>
            <div className="mt-6 p-4 bg-slate-900 rounded-xl">
              <div className="text-xs text-slate-500 mb-1">Office Hours</div>
              <div className="text-sm font-medium">{siteConfig.contact.officeHours}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="hover:text-orange-400 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-orange-400 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
