export interface Project {
  id: string;
  title: string;
  category: "Power BI" | "Excel" | "Tableau" | "SQL" | "Python";
  description: string;
  metrics: { label: string; value: string; trend?: "up" | "down" | "neutral" }[];
  tags: string[];
  imageUrl: string;
  liveDemoUrl?: string;
  features: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Key of Lucide icons
  category: "Core Solutions" | "Data Engineering" | "Specialized Reporting";
  technologies: string[];
}

export interface Skill {
  name: string;
  percentage: number;
  category: "BI Tools" | "Data Engineering" | "Languages & Libraries" | "Methodologies";
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  logo: string;
  comment: string;
  rating: number;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  views: number;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
