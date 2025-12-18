"use client";

import React from "react";
import { useLanguage } from "@/components/providers";
import { Quote } from "lucide-react";

export function Testimonials() {
    const { t } = useLanguage();

    const testimonials = [
        {
            id: 1,
            name: t('test_1_name'),
            role: t('test_1_role'),
            msg: t('test_1_msg'),
            image: "https://randomuser.me/api/portraits/men/32.jpg"
        },
        {
            id: 2,
            name: t('test_2_name'),
            role: t('test_2_role'),
            msg: t('test_2_msg'),
            image: "https://randomuser.me/api/portraits/women/44.jpg"
        },
        {
            id: 3,
            name: t('test_3_name'),
            role: t('test_3_role'),
            msg: t('test_3_msg'),
            image: "https://randomuser.me/api/portraits/men/85.jpg"
        }
    ];

    return (
        <section className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -right-64 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-5xl font-bold font-display text-slate-900 dark:text-white mb-6">
                        {t('testimonials_title')}
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                        {t('testimonials_desc')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow relative"
                        >
                            <Quote className="absolute top-8 right-8 w-8 h-8 text-orange-100 dark:text-orange-900/40" />

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-orange-100 dark:border-orange-900/30">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 dark:text-white">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-xs font-medium text-orange-600 dark:text-orange-400 uppercase tracking-wide">
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>

                            <p className="text-slate-600 dark:text-slate-400 italic leading-relaxed">
                                "{testimonial.msg}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
