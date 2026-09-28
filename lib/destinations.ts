export interface Destination {
  id: string;
  name: string;
  slug: string;
  flag: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  cardImage: string;
  color: string;
  highlights: string[];
  intakes: { name: string; months: string }[];
  requirements: { category: string; details: string }[];
  costs: { item: string; amount: string }[];
  workRights: string;
  pathwayToPR: string;
  popularPrograms: string[];
  whyChoose: string[];
  visaSuccessRate: number;
  processingTime: string;
}

export const destinations: Destination[] = [
  {
    id: "japan",
    name: "Japan",
    slug: "japan",
    flag: "🇯🇵",
    tagline: "Where Tradition Meets Tomorrow",
    shortDescription: "Affordable education, rich culture, and incredible work opportunities in the world's most innovative nation.",
    fullDescription: "Japan offers an unmatched combination of cutting-edge education, affordable living costs, and a culture that values hard work and precision. For Nepali students, Japan represents opportunity - with generous part-time work allowances and post-study career paths in technology, engineering, and business. Our decade of experience sending students to Japan means we know exactly what it takes to succeed.",
    heroImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2070&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2092&auto=format&fit=crop",
    color: "rose",
    highlights: [
      "Affordable tuition (¥600K-800K/year)",
      "Part-time work: 28 hrs/week",
      "98% visa success rate",
      "Free Japanese classes included",
      "Safe, clean environment",
      "World-class technology exposure",
    ],
    intakes: [
      { name: "Spring", months: "April" },
      { name: "Summer", months: "July" },
      { name: "Fall", months: "October" },
      { name: "Winter", months: "January" },
    ],
    requirements: [
      { category: "Language", details: "JLPT N5 or NAT 5 minimum (we provide free classes)" },
      { category: "Education", details: "10+2 completion with minimum 50% marks" },
      { category: "Financial", details: "NPR 15-20 lakhs bank balance (20 lakhs recommended)" },
      { category: "Age", details: "Generally 18-30 years old" },
    ],
    costs: [
      { item: "Tuition (Language School)", amount: "¥600,000 - ¥800,000/year" },
      { item: "Living Expenses", amount: "¥80,000 - ¥120,000/month" },
      { item: "Total First Year", amount: "NPR 18-25 lakhs approximately" },
    ],
    workRights: "28 hours/week during semesters, unlimited during holidays. Average hourly wage: ¥1,000-1,200",
    pathwayToPR: "Work visa after graduation → 5 years of residence → Permanent Residency application. Many pathways available through employment.",
    popularPrograms: [
      "Japanese Language Programs",
      "Business Administration",
      "Information Technology",
      "Automobile Engineering",
      "Hospitality & Tourism",
      "Animation & Manga Studies",
    ],
    whyChoose: [
      "Our 98% visa success rate for Japan is among the highest in Nepal",
      "Free JLPT/NAT preparation classes included with your application",
      "Direct partnerships with 30+ Japanese language schools and universities",
      "Comprehensive pre-departure orientation about Japanese culture and life",
      "Post-arrival support network in major Japanese cities",
    ],
    visaSuccessRate: 98,
    processingTime: "3-4 months",
  },
  {
    id: "australia",
    name: "Australia",
    slug: "australia",
    flag: "🇦🇺",
    tagline: "World-Class Education, Endless Possibilities",
    shortDescription: "Globally ranked universities, post-study work rights, and a clear pathway to permanent residency.",
    fullDescription: "Australia consistently ranks among the top destinations for international education. With world-renowned universities, a welcoming multicultural society, and one of the most generous post-study work visa systems, Australia offers Nepali students both quality education and genuine career prospects. The recent removal of work hour caps makes it even more attractive for students who need to support themselves financially.",
    heroImage: "https://images.unsplash.com/photo-1523482580672-01e6f283a05d?q=80&w=2000&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2070&auto=format&fit=crop",
    color: "blue",
    highlights: [
      "Top 100 global universities",
      "2-6 years post-study work visa",
      "No work hour restrictions",
      "Clear PR pathway",
      "High quality of life",
      "Strong Nepali community",
    ],
    intakes: [
      { name: "Semester 1", months: "February/March" },
      { name: "Semester 2", months: "July/August" },
    ],
    requirements: [
      { category: "Language", details: "IELTS 6.0+ overall or PTE 50+ (varies by course)" },
      { category: "Education", details: "10+2 for diploma/bachelor's, Bachelor's for master's" },
      { category: "Financial", details: "Genuine Temporary Entrant (GTE) + funds proof" },
      { category: "Health", details: "Medical examination and health insurance required" },
    ],
    costs: [
      { item: "Tuition (Diploma)", amount: "AUD 15,000 - 25,000/year" },
      { item: "Tuition (Bachelor's)", amount: "AUD 25,000 - 45,000/year" },
      { item: "Living Expenses", amount: "AUD 21,000 - 25,000/year" },
      { item: "Total First Year", amount: "NPR 28-40 lakhs approximately" },
    ],
    workRights: "Unlimited work hours for student visa holders (2024 policy). Minimum wage: AUD 23.23/hour",
    pathwayToPR: "485 Graduate Work Visa (2-6 years) → Skilled Migration points → 189/190 PR visa application",
    popularPrograms: [
      "Information Technology",
      "Business & Accounting",
      "Engineering",
      "Health Sciences & Nursing",
      "Hospitality Management",
      "Construction Management",
    ],
    whyChoose: [
      "Partnerships with major Australian universities and colleges",
      "Expert guidance on GTE statement preparation",
      "Scholarship assistance for eligible students",
      "PTE preparation classes with proven score improvement",
      "Strong network of alumni across Australian cities",
    ],
    visaSuccessRate: 95,
    processingTime: "4-8 weeks",
  },
  {
    id: "canada",
    name: "Canada",
    slug: "canada",
    flag: "🇨🇦",
    tagline: "Study, Work, Immigrate",
    shortDescription: "The most immigration-friendly destination with co-op programs and direct pathways to permanent residency.",
    fullDescription: "Canada stands out as one of the most welcoming countries for international students. With its points-based immigration system, studying in Canada can be the first step toward permanent residency. The education system emphasizes practical skills through co-op programs, and the strong job market means excellent prospects after graduation. If long-term settlement is your goal, Canada should be at the top of your list.",
    heroImage: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=2011&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1517935706615-2717063c2225?q=80&w=1965&auto=format&fit=crop",
    color: "red",
    highlights: [
      "Easiest PR pathway",
      "Co-op programs available",
      "3-year work permit (PGWP)",
      "Affordable vs USA/UK",
      "Safe & multicultural",
      "High living standards",
    ],
    intakes: [
      { name: "Fall", months: "September" },
      { name: "Winter", months: "January" },
      { name: "Summer", months: "May" },
    ],
    requirements: [
      { category: "Language", details: "IELTS 6.0+ overall or PTE 55+ (varies by program)" },
      { category: "Education", details: "10+2 for diploma/bachelor's, Bachelor's for master's" },
      { category: "Financial", details: "GIC (CAD 20,635) + first year tuition proof" },
      { category: "Documents", details: "SOPs, References, Academic records" },
    ],
    costs: [
      { item: "Tuition (College Diploma)", amount: "CAD 15,000 - 20,000/year" },
      { item: "Tuition (University)", amount: "CAD 20,000 - 35,000/year" },
      { item: "Living Expenses", amount: "CAD 12,000 - 15,000/year" },
      { item: "Total First Year", amount: "NPR 25-35 lakhs approximately" },
    ],
    workRights: "20 hours/week during semesters, unlimited during scheduled breaks. Co-op allows full-time paid work as part of the program.",
    pathwayToPR: "PGWP (1-3 years based on study duration) → Canadian Experience Class (CEC) → Express Entry PR",
    popularPrograms: [
      "Computer Science & IT",
      "Business Analytics",
      "Engineering Technology",
      "Healthcare & Nursing",
      "Hospitality & Culinary",
      "Supply Chain Management",
    ],
    whyChoose: [
      "Deep understanding of Canadian immigration pathways",
      "SDS (Student Direct Stream) application expertise",
      "Co-op program selection guidance",
      "GIC and financial planning assistance",
      "Express Entry points optimization advice",
    ],
    visaSuccessRate: 92,
    processingTime: "8-12 weeks (4 weeks via SDS)",
  },
  {
    id: "europe",
    name: "Europe",
    slug: "europe",
    flag: "🇪🇺",
    tagline: "Quality Education, Affordable Dreams",
    shortDescription: "Study in world-class institutions with low or zero tuition fees across Germany, France, Poland, and more.",
    fullDescription: "Europe offers something unique: world-class education at a fraction of the cost. Germany's public universities charge almost no tuition. Poland and other EU countries offer affordable, high-quality programs. With the Schengen visa allowing free travel across 27 countries, studying in Europe is both an educational and cultural adventure. For students seeking quality without the heavy price tag, Europe is the answer.",
    heroImage: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2070&auto=format&fit=crop",
    cardImage: "https://images.unsplash.com/photo-1491557345352-5929e343eb89?q=80&w=2070&auto=format&fit=crop",
    color: "indigo",
    highlights: [
      "Free/low tuition (Germany)",
      "Schengen travel access",
      "English-taught programs",
      "Rich cultural experience",
      "Strong job market",
      "Research opportunities",
    ],
    intakes: [
      { name: "Winter Semester", months: "September/October" },
      { name: "Summer Semester", months: "March/April" },
    ],
    requirements: [
      { category: "Language", details: "IELTS 6.0+, German B1 (for German-taught programs)" },
      { category: "Education", details: "10+2 for bachelor's, Bachelor's for master's" },
      { category: "Financial", details: "Blocked account €11,904/year (Germany)" },
      { category: "Others", details: "Motivation letter, academic transcripts" },
    ],
    costs: [
      { item: "Tuition (Germany Public)", amount: "€0 - €500/semester" },
      { item: "Tuition (Poland/Private)", amount: "€2,000 - €6,000/year" },
      { item: "Living Expenses", amount: "€800 - €1,200/month" },
      { item: "Total First Year (Germany)", amount: "NPR 15-20 lakhs approximately" },
    ],
    workRights: "Germany: 20 hours/week during semesters, full-time during breaks. Varies by country.",
    pathwayToPR: "Job Seeker Visa (Germany) → Work permit → EU Blue Card → Permanent Settlement after 2-5 years",
    popularPrograms: [
      "Engineering (all fields)",
      "Computer Science",
      "Business Administration",
      "Natural Sciences",
      "Architecture",
      "Renewable Energy",
    ],
    whyChoose: [
      "Blocked account setup guidance for Germany",
      "APS certificate assistance for German applications",
      "University shortlisting across multiple EU countries",
      "German language preparation resources",
      "Post-study work visa guidance for different EU countries",
    ],
    visaSuccessRate: 90,
    processingTime: "6-12 weeks",
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getAllDestinationSlugs(): string[] {
  return destinations.map((d) => d.slug);
}
