export interface Guide {
  id: string;
  topic: string;
  desc: string;
  lastUpdates: string;
  category: string;
  img: string;
}

export const Guides: Guide[] = [
  {
    id: "2233771949",
    topic: "My View Matters",
    desc: "Bring your view to our cyberspace portal and verify your thoughts.",
    lastUpdates: "Updated 30 days ago",
    category: "Cybersecurity",
    img: "/img/Guide/g1.jpg",
  },
  {
    id: "2233771950",
    topic: "Blockchain Security",
    desc: "Learn how to protect your wallet and stay safe in Web3.",
    lastUpdates: "Updated 10 days ago",
    category: "Web3",
    img: "/img/Guide/g2.jpg",
  },
  {
    id: "2233771951",
    topic: "AI Fundamentals",
    desc: "Understand how AI works and how to leverage it effectively.",
    lastUpdates: "Updated 5 days ago",
    category: "Artificial Intelligence",
    img: "/img/Guide/g3.jpg",
  },
];