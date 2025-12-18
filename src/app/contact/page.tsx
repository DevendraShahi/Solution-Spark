"use client";

import React, { useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Send, Loader2 } from "lucide-react";
import { sendContactEmail } from "@/app/actions/send-email";

const formSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email"),
    phone: z.string().min(10, "Phone is required"),
    destination: z.string().optional(),
    message: z.string().min(10, "Message is too short"),
});

type FormData = z.infer<typeof formSchema>;

const initialState = {
    success: false,
    message: "",
};

export default function ContactPage() {
    const [state, formAction, isPending] = useActionState(sendContactEmail, initialState);

    const {
        register,
        formState: { errors },
        reset
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    useEffect(() => {
        if (state.success) {
            reset();
        }
    }, [state.success, reset]);

    return (
        <main className="min-h-screen bg-slate-50 dark:bg-slate-950 py-16 lg:py-24">

            {/* Header */}
            <div className="container mx-auto px-4 mb-12 text-center">
                <h1 className="text-4xl lg:text-5xl font-bold font-display text-slate-900 dark:text-white mb-4">Contact Us</h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Have questions about studying abroad? Visit our office or send us a message.
                </p>
            </div>

            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* Left: Contact Info */}
                    <div className="space-y-6">
                        {/* Info Cards */}
                        <div className="grid grid-cols-1 gap-4">
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 dark:text-white mb-1">Our Office</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            Bagbazar-28, Siddartha Marg<br />
                                            Kathmandu, Nepal
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center shrink-0">
                                        <Phone className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 dark:text-white mb-1">Call Us</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            01-5320880<br />
                                            9851248324
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-900 p-6 rounded-lg border border-slate-200 dark:border-slate-800">
                                <div className="flex items-start gap-4">
                                    <div className="w-11 h-11 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center shrink-0">
                                        <Mail className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 dark:text-white mb-1">Email</h3>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">
                                            sltnspark@gmail.com
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="h-[300px] rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800">
                            <iframe
                                src="https://www.google.com/maps?q=27.704804,85.318846&hl=en&z=17&output=embed"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Solution Spark Location"
                            ></iframe>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="bg-white dark:bg-slate-900 p-8 rounded-lg border border-slate-200 dark:border-slate-800">
                        <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mb-6">Send a Message</h2>

                        <form action={formAction} className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                                    <input
                                        {...register("name")}
                                        name="name"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white"
                                        placeholder="Ram Sharma"
                                    />
                                    {errors.name && <p className="text-orange-500 text-xs mt-1">{errors.name.message}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone</label>
                                    <input
                                        {...register("phone")}
                                        name="phone"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white"
                                        placeholder="98XXXXXXXX"
                                    />
                                    {errors.phone && <p className="text-orange-500 text-xs mt-1">{errors.phone.message}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
                                    <input
                                        {...register("email")}
                                        name="email"
                                        type="email"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white"
                                        placeholder="ram@example.com"
                                    />
                                    {errors.email && <p className="text-orange-500 text-xs mt-1">{errors.email.message}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Destination</label>
                                    <select
                                        {...register("destination")}
                                        name="destination"
                                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-white"
                                    >
                                        <option value="">Select Country</option>
                                        <option value="Japan">Japan</option>
                                        <option value="Australia">Australia</option>
                                        <option value="Canada">Canada</option>
                                        <option value="Europe">Europe</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                <textarea
                                    {...register("message")}
                                    name="message"
                                    rows={4}
                                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all resize-none text-slate-900 dark:text-white"
                                    placeholder="Tell us about your education background..."
                                />
                                {errors.message && <p className="text-orange-500 text-xs mt-1">{errors.message.message}</p>}
                            </div>

                            {state.message && (
                                <div className={`p-4 rounded-lg text-sm ${state.success ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800' : 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border border-orange-200 dark:border-orange-800'}`}>
                                    {state.message}
                                </div>
                            )}

                            <button
                                disabled={isPending}
                                type="submit"
                                className="w-full py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                                {isPending ? "Sending..." : "Send Message"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
}
