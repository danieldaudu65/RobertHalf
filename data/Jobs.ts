export interface Category {
  id: string | null;
  title: string;
  description: string;
  jobs: string[];
  learnMore: string;
  image: string;
}

export const categories: Category[] = [
  {
    title: "Finance & Accounting",
    description: "From accountants to CFOs, we'll bring you top candidates with in-demand skills and experience and help manage the hiring process for you.",
    jobs: [
      "Accounts Receivable Specialist",
      "Senior Accountant",
      "Corporate Controller",
      "Financial Analyst",
      "Business Analyst",
      "Senior Auditor",
    ],
    learnMore: "Learn more about our Accounting & Finance hiring solutions",
    image: "/images/specialized-talent/finance.png",
    id: "1"
  },
  {
    title: "Technology",
    description:
      "Whether you're hiring developers, cloud engineers, cybersecurity professionals, or IT leaders, we'll connect you with highly skilled technology talent to keep your business moving forward.",
    jobs: [
      "Software Engineer",
      "Frontend Developer",
      "Backend Developer",
      "Cloud Engineer",
      "Cybersecurity Analyst",
      "DevOps Engineer",
    ],
    id: "2",

    learnMore: "Learn more about our Technology hiring solutions",
    image: "/images/specialized-talent/technology.png",
  },
  {
    title: "Marketing & Creative",
    description:
      "Build a high-performing marketing and creative team with professionals who can strengthen your brand, drive growth, and deliver impactful campaigns.",
    jobs: [
      "Marketing Manager",
      "Graphic Designer",
      "Content Strategist",
      "UX/UI Designer",
      "SEO Specialist",
      "Digital Marketing Manager",
    ],
    id: "3",

    learnMore: "Learn more about our Marketing & Creative hiring solutions",
    image: "/images/specialized-talent/marketing.png",
  },
  {
    title: "Legal",
    description:
      "Find experienced legal professionals, from paralegals to corporate counsel, who can support your organization with confidence and expertise.",
    jobs: [
      "Paralegal",
      "Legal Assistant",
      "Corporate Counsel",
      "Compliance Officer",
      "Contract Administrator",
      "Litigation Attorney",
    ],
    id: "4",
    learnMore: "Learn more about our Legal hiring solutions",
    image: "/images/specialized-talent/legal.png",
  },
  {
    title: "Administrative & Customer Support",
    description:
      "Hire dependable administrative and customer support professionals who keep your business running efficiently and deliver exceptional service.",
    jobs: [
      "Administrative Assistant",
      "Executive Assistant",
      "Office Manager",
      "Customer Support Specialist",
      "Customer Success Manager",
      "Receptionist",
    ],
    id: "5",
    learnMore:
      "Learn more about our Administrative & Customer Support hiring solutions",
    image: "/images/specialized-talent/administrative.png",
  },
];