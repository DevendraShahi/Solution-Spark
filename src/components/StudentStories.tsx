"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, User, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/providers";

interface Story {
    id: number;
    name: string;
    destination: string;
    videoUrl: string;
    thumbnail: string;
}

const stories: Story[] = [
    {
        id: 1,
        name: "Sagar Shrestha",
        destination: "Japan",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
        thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070",
    },
    {
        id: 2,
        name: "Anjali Gurung",
        destination: "Australia",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
        thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071",
    },
    {
        id: 3,
        name: "Bibek Thapa",
        destination: "Japan",
        videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
        thumbnail: "https://images.unsplash.com/photo-1523240715639-99a8080f4f9f?q=80&w=2070",
    },
];

export function StudentStories() {
    const { t } = useLanguage();
    const [selectedStory, setSelectedStory] = useState<Story | null>(null);

    return (
        <section className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl lg:text-5xl font-bold font-display text-slate-900 dark:text-white mb-6">
                                {t("stories_title")}
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                                {t("stories_desc")}
                            </p>
                        </motion.div>
                    </div>
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="group inline-flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold rounded-xl hover:bg-orange-600 hover:text-white transition-all duration-300 shadow-sm"
                    >
                        {t("stories_view_more")}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {stories.map((story, idx) => (
                        <motion.div
                            key={story.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="group relative"
                        >
                            <div
                                className="relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer shadow-xl transition-all duration-500 group-hover:shadow-orange-500/10"
                                onClick={() => setSelectedStory(story)}
                            >
                                {/* Thumbnail */}
                                <img
                                    src={story.thumbnail}
                                    alt={story.name}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                                {/* Content Overlay */}
                                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                    <div className="space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold text-white uppercase tracking-widest">
                                            <User className="w-3 h-3" />
                                            {story.destination}
                                        </div>
                                        <h3 className="text-2xl font-bold text-white">
                                            {story.name}
                                        </h3>
                                        <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            Success Story • 2024
                                        </p>
                                    </div>
                                </div>

                                {/* Play Button */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform duration-300">
                                        <Play className="w-6 h-6 text-orange-600 fill-orange-600 ml-1" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {selectedStory && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-slate-950/90 backdrop-blur-xl"
                        onClick={() => setSelectedStory(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="relative w-full max-w-5xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-colors"
                                onClick={() => setSelectedStory(null)}
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <iframe
                                src={`${selectedStory.videoUrl}?autoplay=1`}
                                title={selectedStory.name}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full"
                            ></iframe>

                            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent pointer-events-none">
                                <h4 className="text-xl font-bold text-white mb-1">{selectedStory.name}</h4>
                                <p className="text-slate-400 text-sm">Experience in {selectedStory.destination}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
