"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/providers";
import { FileText, GraduationCap, Plane, UserCheck, School } from "lucide-react";

export function ProcessSteps() {
    const { t } = useLanguage();

    const steps = [
        {
            icon: <UserCheck className="w-6 h-6" />,
            title: t("step_1_title"),
            desc: t("step_1_desc"),
        },
        {
            icon: <School className="w-6 h-6" />,
            title: t("step_2_title"),
            desc: t("step_2_desc"),
        },
        {
            icon: <FileText className="w-6 h-6" />,
            title: t("step_3_title"),
            desc: t("step_3_desc"),
        },
        {
            icon: <GraduationCap className="w-6 h-6" />,
            title: t("step_4_title"),
            desc: t("step_4_desc"),
        },
        {
            icon: <Plane className="w-6 h-6" />,
            title: t("step_5_title"),
            desc: t("step_5_desc"),
        },
    ];

    return (
        <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800" />

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                {steps.map((step, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="relative group"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 rounded-full bg-white dark:bg-slate-900 border-4 border-slate-100 dark:border-slate-800 flex items-center justify-center mb-6 relative z-10 group-hover:border-orange-500 transition-colors duration-300">
                                <div className="w-16 h-16 rounded-full bg-orange-50 dark:bg-orange-900/10 flex items-center justify-center text-orange-600 dark:text-orange-400 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                                    {step.icon}
                                </div>
                                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold text-sm">
                                    {idx + 1}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white mb-2">
                                {step.title}
                            </h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                {step.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
