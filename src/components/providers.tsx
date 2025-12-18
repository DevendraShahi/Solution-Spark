"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// --- Language Context ---
type Language = "en" | "ne";
type LanguageContextType = {
    lang: Language;
    setLang: (lang: Language) => void;
    t: (key: string) => string;
};

// Simple Dictionary for Demo
const translations = {
    en: {
        nav_home: "Home",
        nav_dest: "Destinations",
        nav_services: "Services",
        nav_stories: "Success Stories",
        nav_contact: "Contact Us",

        // Hero
        hero_badge: "Trusted Education Partner",
        hero_title_1: "Your Gateway to",
        hero_title_2: "Study Abroad",
        hero_desc: "Solution Spark provides complete support for Nepali students aspiring to study in Japan and Australia—from counseling to visa success.",
        btn_assess: "Get Free Assessment",
        btn_explore: "View Countries",
        stat_visa: "Visa Success",
        stat_exp: "Years Exp.",
        stat_students: "Students",
        badge_intake: "Next Intake",

        // Services
        services_title: "Our Services",
        services_desc: "Comprehensive support to make your study abroad journey successful.",
        service_counsel_title: "Career Counseling",
        service_counsel_desc: "Expert guidance to choose the right course and university for your profile.",
        service_visa_title: "Visa Processing",
        service_visa_desc: "Complete documentation support with 98% success rate.",
        service_lang_title: "Language Classes",
        service_lang_desc: "Free JLPT, NAT, PTE, and IELTS preparation courses.",
        service_uni_title: "University Admission",
        service_uni_desc: "Direct applications to partnered universities worldwide.",
        service_pre_title: "Pre-Departure",
        service_pre_desc: "Essential guidance on culture, accommodation, and travel.",
        service_post_title: "Post-Arrival Support",
        service_post_desc: "Continued assistance after you land in the new country.",

        // Destinations
        dest_title: "Popular Destinations",
        dest_desc: "Countries offering quality education and opportunities.",
        dest_view_all: "View All",
        dest_japan_desc: "Affordable tuition with extensive part-time work opportunities.",
        dest_australia_desc: "World-class universities with excellent post-study work options.",
        learn_more: "Learn More",

        // CTA
        cta_title: "Start Your Journey Today",
        cta_desc: "Visit our office in Bagbazar for a free consultation and profile assessment.",
        btn_book: "Book Appointment",
        btn_call: "Call 01-5320880",

        // Testimonials
        testimonials_title: "Student Success Stories",
        testimonials_desc: "Hear from students who have successfully reached their dream destinations with our help.",
        test_1_name: "Sagar Shrestha",
        test_1_role: "Student in Japan",
        test_1_msg: "Solution Spark made my dream of studying in Japan a reality. The language classes were excellent and the visa process was smooth.",
        test_2_name: "Anjali Gurung",
        test_2_role: "Student in Australia",
        test_2_msg: "The counselors are very supportive. They guided me through every step of the university application and visa process.",
        test_3_name: "Bibek Thapa",
        test_3_role: "Student in Japan",
        test_3_msg: "I highly recommend Solution Spark for anyone looking to go abroad. Their guidance is genuine and very helpful.",

        // Student Stories
        stories_title: "Student Stories & Experiences",
        stories_desc: "Watch our students share their journey and experiences of studying abroad with Solution Spark.",
        stories_view_more: "View More Stories",

        // Services Page
        services_hero_title: "Our Comprehensive Services",
        services_hero_desc: "We provide end-to-end support for your study abroad journey, ensuring a smooth transition from Nepal to your dream destination.",

        // Process Steps
        process_title: "How It Works",
        process_desc: "Your journey to studying abroad in 5 simple steps.",
        step_1_title: "Profile Assessment",
        step_1_desc: "Free initial counseling to understand your academic background and goals.",
        step_2_title: "University Selection",
        step_2_desc: "Choosing the right institution and course that matches your career aspirations.",
        step_3_title: "Documentation",
        step_3_desc: "Guidance on preparing financial documents, SOPs, and application materials.",
        step_4_title: "Visa Application",
        step_4_desc: "Expert assistance with visa forms, interview preparation, and submission.",
        step_5_title: "Departure",
        step_5_desc: "Pre-departure briefing and travel arrangements to ensure a safe journey.",

        // FAQ
        faq_title: "Frequently Asked Questions",
        faq_q1: "How much does the counseling cost?",
        faq_a1: "Our initial counseling and profile assessment are completely free of charge.",
        faq_q2: "Do you help with scholarships?",
        faq_a2: "Yes, we guide eligible students to apply for various university and government scholarships.",
        faq_q3: "Which countries do you serve?",
        faq_a3: "We soundly specialize in Japan and Australia, with a proven track record of success.",
    },
    ne: {
        nav_home: "गृहपृष्ठ",
        nav_dest: "गन्तव्यहरू",
        nav_services: "सेवाहरू",
        nav_stories: "सफलताका कथाहरू",
        nav_contact: "सम्पर्क गर्नुहोस्",

        // Hero
        hero_badge: "विश्वसनीय शिक्षा साझेदार",
        hero_title_1: "विदेश अध्ययनको",
        hero_title_2: "तपाईंको ढोका",
        hero_desc: "सोलुसन स्पार्कले जापान र अष्ट्रेलियामा अध्ययन गर्न चाहने नेपाली विद्यार्थीहरूलाई परामर्शदेखि भिसा सफलतासम्म पूर्ण सहयोग प्रदान गर्दछ।",
        btn_assess: "निःशुल्क मूल्याङ्कन",
        btn_explore: "देशहरू हेर्नुहोस्",
        stat_visa: "भिसा सफलता",
        stat_exp: "वर्ष अनुभव",
        stat_students: "विद्यार्थी",
        badge_intake: "अर्को भर्ना",

        // Services
        services_title: "हाम्रा सेवाहरू",
        services_desc: "तपाईंको विदेश अध्ययन यात्रा सफल बनाउन व्यापक सहयोग।",
        service_counsel_title: "क्यारियर परामर्श",
        service_counsel_desc: "तपाईंको प्रोफाइलको लागि सही पाठ्यक्रम र विश्वविद्यालय छनोट गर्न विशेषज्ञ मार्गदर्शन।",
        service_visa_title: "भिसा प्रशोधन",
        service_visa_desc: "९८% सफलता दरसहित पूर्ण कागजात सहयोग।",
        service_lang_title: "भाषा कक्षाहरू",
        service_lang_desc: "निःशुल्क JLPT, NAT, PTE, र IELTS तयारी पाठ्यक्रमहरू।",
        service_uni_title: "विश्वविद्यालय भर्ना",
        service_uni_desc: "विश्वभरका साझेदार विश्वविद्यालयहरूमा प्रत्यक्ष आवेदन।",
        service_pre_title: "प्रस्थान-पूर्व",
        service_pre_desc: "संस्कृति, आवास र यात्राबारे आवश्यक मार्गदर्शन।",
        service_post_title: "आगमनपछि सहयोग",
        service_post_desc: "तपाईं नयाँ देशमा पुगेपछि निरन्तर सहयोग।",

        // Destinations
        dest_title: "लोकप्रिय गन्तव्यहरू",
        dest_desc: "गुणस्तरीय शिक्षा र अवसर प्रदान गर्ने देशहरू।",
        dest_view_all: "सबै हेर्नुहोस्",
        dest_japan_desc: "व्यापक पार्ट-टाइम कामको अवसरसहित किफायती शुल्क।",
        dest_australia_desc: "उत्कृष्ट अध्ययनपछि कामको विकल्पसहित विश्वस्तरीय विश्वविद्यालयहरू।",
        learn_more: "थप जान्नुहोस्",

        // CTA
        cta_title: "आफ्नो यात्रा आज सुरु गर्नुहोस्",
        cta_desc: "निःशुल्क परामर्श र प्रोफाइल मूल्याङ्कनको लागि बागबजारमा रहेको हाम्रो कार्यालयमा आउनुहोस्।",
        btn_book: "समय तालिका बनाउनुहोस्",
        btn_call: "फोन गर्नुहोस् ०१-५३२०८८०",

        // Testimonials
        testimonials_title: "विद्यार्थी सफलताका कथाहरू",
        testimonials_desc: "हाम्रो सहयोगमा आफ्नो सपनाको गन्तव्यमा पुगेका विद्यार्थीहरूको अनुभव सुन्नुहोस्।",
        test_1_name: "सागर श्रेष्ठ",
        test_1_role: "जापानमा विद्यार्थी",
        test_1_msg: "सोलुसन स्पार्कले मेरो जापानमा पढ्ने सपना पूरा गर्यो। भाषा कक्षाहरू उत्कृष्ट थिए र भिसा प्रक्रिया सहज थियो।",
        test_2_name: "अञ्जली गुरुङ",
        test_2_role: "अष्ट्रेलियामा विद्यार्थी",
        test_2_msg: "परामर्शदाताहरू धेरै सहयोगी छन्। उहाँहरूले मलाई विश्वविद्यालय आवेदन र भिसा प्रक्रियाको प्रत्येक चरणमा मार्गदर्शन गर्नुभयो।",
        test_3_name: "विवेक थापा",
        test_3_role: "जापानमा विद्यार्थी",
        test_3_msg: "विदेश जान चाहने जो कोहीका लागि म सोलुसन स्पार्क सिफारिस गर्दछु। उहाँहरूको मार्गदर्शन निष्पक्ष र धेरै उपयोगी छ।",

        // Student Stories
        stories_title: "विद्यार्थीका अनुभवहरू",
        stories_desc: "सोलुसन स्पार्कसँग विदेश अध्ययनको आफ्नो यात्रा र अनुभवहरू साझा गर्ने हाम्रा विद्यार्थीहरूलाई हेर्नुहोस्।",
        stories_view_more: "थप कथाहरू हेर्नुहोस्",

        // Services Page
        services_hero_title: "हाम्रा विस्तृत सेवाहरू",
        services_hero_desc: "हामी तपाईंको विदेश अध्ययन यात्राको लागि सुरुदेखि अन्त्यसम्म पूर्ण सहयोग प्रदान गर्दछौं, नेपालदेखि तपाईंको सपनाको गन्तव्यसम्म सहज संक्रमण सुनिश्चित गर्दै।",

        // Process Steps
        process_title: "यो कसरी काम गर्दछ",
        process_desc: "५ सरल चरणहरूमा तपाईंको विदेश अध्ययनको यात्रा।",
        step_1_title: "प्रोफाइल मूल्याङ्कन",
        step_1_desc: "तपाईंको शैक्षिक पृष्ठभूमि र लक्ष्यहरू बुझ्न निःशुल्क प्रारम्भिक परामर्श।",
        step_2_title: "विश्वविद्यालय छनोट",
        step_2_desc: "तपाईंको क्यारियर आकांक्षाहरूसँग मेल खाने सही संस्था र पाठ्यक्रम छनोट।",
        step_3_title: "कागजात तयारी",
        step_3_desc: "आर्थिक कागजातहरू, SOP र आवेदन सामग्रीहरू तयार गर्न मार्गदर्शन।",
        step_4_title: "भिसा आवेदन",
        step_4_desc: "भिसा फारम, अन्तर्वार्ता तयारी, र पेश गर्न विशेषज्ञ सहायता।",
        step_5_title: "प्रस्थान",
        step_5_desc: "सुरक्षित यात्रा सुनिश्चित गर्न प्रस्थान-पूर्व जानकारी र यात्रा व्यवस्था।",

        // FAQ
        faq_title: "प्रायः सोधिने प्रश्नहरू",
        faq_q1: "परामर्शको शुल्क कति लाग्छ?",
        faq_a1: "हाम्रो प्रारम्भिक परामर्श र प्रोफाइल मूल्याङ्कन पूर्ण रूपमा निःशुल्क छ।",
        faq_q2: "के तपाईं छात्रवृत्तिमा मद्दत गर्नुहुन्छ?",
        faq_a2: "हो, हामी योग्य विद्यार्थीहरूलाई विभिन्न विश्वविद्यालय र सरकारी छात्रवृत्तिहरूको लागि आवेदन दिन मार्गदर्शन गर्छौं।",
        faq_q3: "तपाईं कुन देशहरूको लागि सेवा दिनुहुन्छ?",
        faq_a3: "हामी जापान र अष्ट्रेलियामा विशेष दख्खल राख्छौं, र सफलताको प्रमाणित इतिहास छ।",
    },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function Providers({ children }: { children: React.ReactNode }) {
    const [lang, setLang] = useState<Language>("en");

    // Translation helper function
    const t = (key: string) => {
        // @ts-ignore
        return translations[lang][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
                {children}
            </NextThemesProvider>
        </LanguageContext.Provider>
    );
}

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within Providers");
    return context;
};
