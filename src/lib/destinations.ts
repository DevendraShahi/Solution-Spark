export type Destination = {
    id: string;
    name: string;
    image: string;
    flag: string; // Emoji or URL
    description: string;
    features: string[];
    intakes: string[];
    universities: number; // Approximate count
    visaSuccess: string;
};

export const destinations: Record<string, Destination> = {
    japan: {
        id: "japan",
        name: "Japan",
        image: "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2092&auto=format&fit=crop", // Tokyo Tower
        flag: "🇯🇵",
        description: "Japan offers a unique blend of high-quality education, rich culture, and excellent career opportunities. It is a top choice for Nepali students seeking technology and language programs.",
        features: [
            "Affordable Tuition Fees",
            "Part-time Work Allowed (28hrs/week)",
            "High Visa Success Rate",
            "Post-study Work Visa Opportunities"
        ],
        intakes: ["April", "July", "October", "January"],
        universities: 700,
        visaSuccess: "98%"
    },
    australia: {
        id: "australia",
        name: "Australia",
        image: "https://images.unsplash.com/photo-1523482580672-01e6f283a05d?q=80&w=2000&auto=format&fit=crop", // Sydney Opera
        flag: "🇦🇺",
        description: "Australia is home to some of the world's leading universities. It offers a multicultural environment and a clear pathway to Permanent Residency (PR) for skilled graduates.",
        features: [
            "Globally Recognized Degrees",
            "High Living Standards",
            "Post-Study Work Rights (2-4 years)",
            "Scholarship Opportunities"
        ],
        intakes: ["February", "July", "November"],
        universities: 43,
        visaSuccess: "95%"
    },
    canada: {
        id: "canada",
        name: "Canada",
        image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?q=80&w=1965&auto=format&fit=crop", // Toronto
        flag: "🇨🇦",
        description: "Canada is known for its welcoming policy towards international students and high quality of life. It provides excellent research opportunities and a direct path to immigration.",
        features: [
            "Affordable Education compared to US/UK",
            "Co-op Programs (Paid Internships)",
            "Easy PR Pathway",
            "Safe & Multicultural Society"
        ],
        intakes: ["September (Fall)", "January (Winter)", "May (Summer)"],
        universities: 90,
        visaSuccess: "92%"
    },
    europe: {
        id: "europe",
        name: "Europe",
        image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2070&auto=format&fit=crop", // Germany/Europe
        flag: "🇪🇺",
        description: "Study in top European destinations like Germany, France, and Denmark. Many public universities offer low or no tuition fees for international students.",
        features: [
            "Low/No Tuition Fees (Germany)",
            "Schengen Visa Travel",
            "English-taught Programs Available",
            "Rich Historical Experience"
        ],
        intakes: ["September", "March"],
        universities: 1000,
        visaSuccess: "94%"
    }
};
