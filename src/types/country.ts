export interface Reason {
    title: string;
    description: string;
}

export interface WhyStudyHere {
    title: string;
    reasons: Reason[];
}

export interface MonthlyExpense {
    category: string;
    amount: string;
    description: string;
}

export interface CostOfLiving {
    title: string;
    description: string;
    currency: string;
    monthlyExpenses: MonthlyExpense[];
    totalMonthly: string;
    totalYearly: string;
}

export interface StudyLevel {
    level: string;
    tuition: string;
    duration: string;
    note?: string;
}

export interface AdditionalCost {
    item: string;
    cost: string;
}

export interface CountryFee {
    country: string;
    tuition: string;
    semesterFee?: string;
    note?: string;
}

export interface CostOfStudying {
    title: string;
    description: string;
    levels: StudyLevel[];
    additionalCosts?: AdditionalCost[];
    countrySpecificFees?: CountryFee[];
    scholarships: string[];
}

export interface University {
    name: string;
    location: string;
    ranking: string;
    specializations: string[];
    tuition: string;
    website: string;
}

export interface Course {
    course: string;
    icon: string;
    image: string;
    description: string;
    scope: string;
    averageSalary: string;
}

export interface City {
    name: string;
    description: string;
    imageUrl: string;
    studentPopulation: string;
    universities: number;
    averageRent: string;
    highlights: string[];
}

export interface FAQ {
    question: string;
    answer: string;
}

export interface QuickFacts {
    visaSuccess: string;
    workRights: string;
    postStudyVisa: string;
    intakes: string[];
    universities: number;
    languageRequirement: string;
}

export interface CountryData {
    id: string;
    name: string;
    flag: string;
    image: string;
    description: string;
    whyStudyHere: WhyStudyHere;
    costOfLiving: CostOfLiving;
    costOfStudying: CostOfStudying;
    popularUniversities: University[];
    popularCourses: Course[];
    topCities: City[];
    faqs: FAQ[];
    quickFacts: QuickFacts;
}
