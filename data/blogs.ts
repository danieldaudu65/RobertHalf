export interface Blog {
    id: number;
    image: string;
    title: string;
    description: string;
    link: string;
    date: string;
    duration: string;
    author: string;
    note: string;
}

export const blogs: Blog[] = [
    {
        image: "/img/Home/demo.jpg",
        id: 123471,
        title: "The Ultimate Guide to Ethical Hacking: Tools, Techniques, and Best Practices",
        description: "Learn how ethical hackers identify vulnerabilities before attackers do. Explore popular tools, penetration testing methods, and industry best practices.",
        link: "/blog/ethical-hacking-guide",
        date: "28 Apr 2024",
        duration: "10 min read",
        author: "Christopher Poleyi",
        note: "Ethical hacking helps organizations discover security weaknesses before cybercriminals exploit them. This guide covers the different phases of penetration testing, essential tools like Nmap, Burp Suite, and Metasploit, and explains how ethical hackers operate within legal boundaries. You'll also learn the importance of reporting vulnerabilities responsibly and continuously improving security through regular assessments."
    },
    {
        image: "/img/Home/demo.jpg",
        id: 123472,
        title: "Understanding Phishing Attacks and How to Stay Safe",
        description: "Discover how phishing scams work and learn practical ways to recognize fake emails, websites, and messages before becoming a victim.",
        link: "/blog/phishing-attacks",
        date: "5 May 2024",
        duration: "7 min read",
        author: "Christopher Poleyi",
        note: "Phishing remains one of the most successful cyberattacks because it targets people rather than systems. Attackers impersonate trusted companies to steal passwords, banking information, or personal data. This article explains common phishing techniques, warning signs to look for, and practical habits that reduce your risk, including enabling multi-factor authentication and verifying suspicious requests."
    },
    {
        image: "/img/Home/demo.jpg",
        id: 123473,
        title: "Password Security in 2024: Beyond Strong Passwords",
        description: "Strong passwords are no longer enough. Learn how password managers, MFA, and passkeys improve your online security.",
        link: "/blog/password-security",
        date: "12 May 2024",
        duration: "8 min read",
        author: "Christopher Poleyi",
        note: "Using unique passwords for every account is essential, but remembering dozens of complex passwords isn't realistic. This article explains how password managers securely store credentials, why multi-factor authentication adds another layer of protection, and how passkeys are replacing traditional passwords for a safer login experience."
    },
    {
        image: "/img/Home/demo.jpg",
        id: 123474,
        title: "How Ransomware Works and How Businesses Can Defend Against It",
        description: "Learn how ransomware spreads, encrypts files, and the steps businesses can take to prevent costly attacks.",
        link: "/blog/ransomware-defense",
        date: "20 May 2024",
        duration: "9 min read",
        author: "Christopher Poleyi",
        note: "Ransomware encrypts files and demands payment before restoring access. Attackers often gain entry through phishing emails, weak passwords, or outdated software. This guide explains how ransomware attacks unfold, why backups are critical, and the importance of regular software updates, endpoint protection, employee training, and incident response planning."
    },
    {
        image: "/img/Home/demo.jpg",
        id: 123475,
        title: "Network Security Fundamentals Every Beginner Should Know",
        description: "Understand the basics of firewalls, VPNs, intrusion detection systems, and network segmentation.",
        link: "/blog/network-security",
        date: "27 May 2024",
        duration: "8 min read",
        author: "Christopher Poleyi",
        note: "A secure network is the foundation of every organization's cybersecurity strategy. This article introduces firewalls, virtual private networks, intrusion detection systems, and network segmentation. You'll learn how these technologies work together to monitor traffic, block unauthorized access, and reduce the impact of potential cyberattacks."
    },
    {
        image: "/img/Home/demo.jpg",
        id: 123476,
        title: "The Rise of AI in Cybersecurity: Opportunities and Risks",
        description: "Artificial intelligence is transforming cybersecurity for both defenders and attackers. Explore its benefits and challenges.",
        link: "/blog/ai-cybersecurity",
        date: "3 Jun 2024",
        duration: "11 min read",
        author: "Christopher Poleyi",
        note: "Artificial intelligence helps security teams detect threats faster, automate investigations, and identify unusual activity. However, attackers are also using AI to create convincing phishing emails, malware, and deepfakes. This article explores how organizations can safely adopt AI while understanding the new security risks it introduces."
    },
    {
        image: "/img/Home/demo.jpg",
        id: 123477,
        title: "Cybersecurity Career Roadmap: Skills, Certifications, and Opportunities",
        description: "Thinking of starting a cybersecurity career? Learn the skills, certifications, and career paths that can help you succeed.",
        link: "/blog/cybersecurity-career",
        date: "10 Jun 2024",
        duration: "12 min read",
        author: "Christopher Poleyi",
        note: "Cybersecurity offers careers in penetration testing, cloud security, digital forensics, governance, and security operations. This guide outlines the technical skills employers value, beginner-friendly certifications, practical labs to build experience, and tips for creating a portfolio that demonstrates your abilities even before landing your first cybersecurity job."
    }
];