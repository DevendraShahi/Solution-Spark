"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, Facebook, Instagram, Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "next-themes";
import { useLanguage } from "../providers";

export function Header() {
    const pathname = usePathname();
    const { theme, setTheme } = useTheme();
    const { lang, setLang, t } = useLanguage();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => setMounted(true), []);

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const toggleLang = () => {
        setLang(lang === "en" ? "ne" : "en");
    };

    const isActive = (path: string) => pathname === path || pathname?.startsWith(path + '/');

    return (
        <header className="sticky top-0 z-50 w-full transition-all duration-300">
            {/* Top Bar */}
            <div className="bg-slate-950 text-slate-400 text-[11px] font-medium tracking-wide py-2 hidden md:block border-b border-slate-800">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <a href="tel:014220880" className="flex items-center gap-1.5 hover:text-white transition-colors">
                            <Phone className="w-3 h-3" /> 01-4220880
                        </a>
                        <a href="mailto:sltnspark@gmail.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
                            <Mail className="w-3 h-3" /> sltnspark@gmail.com
                        </a>
                        <span className="flex items-center gap-1.5 text-slate-500">
                            <MapPin className="w-3 h-3" /> Bagbazar, Kathmandu
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-slate-600">Follow us:</span>
                        <div className="flex gap-4">
                            <a href="https://www.facebook.com/sltnspark" target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 transition-colors">
                                <Facebook className="w-3.5 h-3.5" />
                            </a>
                            <a href="#" className="hover:text-orange-500 transition-colors">
                                <Instagram className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <div className="glass-panel border-0 border-b border-slate-200/50 dark:border-slate-800/50">
                <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center p-1 shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
                            <img
                                src={"/img/icon.png"}
                                alt="Solution Spark"
                                className="w-full h-full object-contain brightness-0 invert"
                            />
                        </div>
                        <div className="leading-tight">
                            <h1 className="text-xl font-bold text-slate-900 dark:text-white font-display tracking-tight">SOLUTION SPARK</h1>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
                        {[
                            { path: '/', label: t('nav_home') },
                            { path: '/destinations', label: t('nav_dest') },
                            { path: '/services', label: t('nav_services') },
                            { path: '/success-stories', label: t('nav_stories') },
                        ].map((link) => (
                            <Link
                                key={link.path}
                                href={link.path}
                                className={`relative py-1 transition-colors ${(link.path === '/' ? pathname === '/' : isActive(link.path))
                                        ? 'text-orange-600 dark:text-orange-500'
                                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                            >
                                {link.label}
                                {(link.path === '/' ? pathname === '/' : isActive(link.path)) && (
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600 dark:bg-orange-500 rounded-full"></span>
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Controls */}
                    <div className="flex items-center gap-3">
                        {/* Language */}
                        <button
                            onClick={toggleLang}
                            className="w-9 h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-1 border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                            title="Switch Language"
                        >
                            {lang === 'en' ? 'NE' : 'EN'}
                        </button>

                        {/* Theme */}
                        {mounted && (
                            <button
                                onClick={toggleTheme}
                                className="w-9 h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300 flex items-center justify-center border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                                title="Toggle Theme"
                            >
                                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                            </button>
                        )}

                        {/* CTA */}
                        <Link
                            href="/contact"
                            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-slate-900 dark:bg-white dark:text-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 dark:hover:bg-slate-200 transition-all shadow-lg shadow-slate-900/10 hover:shadow-slate-900/20 hover:-translate-y-0.5"
                        >
                            {t('nav_contact')}
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
