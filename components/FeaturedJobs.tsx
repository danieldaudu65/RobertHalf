import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaBriefcase,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const jobs = [
  {
    title: "Senior Frontend Developer",
    company: "BlockHub Technologies",
    location: "Remote",
    type: "Full Time",
    salary: "₦900k - ₦1.4M / month",
    skills: ["React", "Next.js", "TypeScript"],
  },
  {
    title: "Smart Contract Engineer",
    company: "ChainLabs",
    location: "Remote",
    type: "Contract",
    salary: "$4,500 / month",
    skills: ["Solidity", "Foundry", "Hardhat"],
  },
  {
    title: "Backend Engineer",
    company: "TechSphere",
    location: "Remote",
    type: "Full Time",
    salary: "₦1.2M / month",
    skills: ["Node.js", "PostgreSQL", "Docker"],
  },
  {
    title: "Product Designer",
    company: "Nova Studio",
    location: "Hybrid",
    type: "Full Time",
    salary: "₦700k / month",
    skills: ["Figma", "UX", "Design Systems"],
  },
  {
    title: "Community Manager",
    company: "BlockHub",
    location: "Remote",
    type: "Full Time",
    salary: "$2,000 / month",
    skills: ["Discord", "Twitter", "Web3"],
  },
  {
    title: "Growth Marketing Specialist",
    company: "LaunchX",
    location: "Remote",
    type: "Full Time",
    salary: "₦850k / month",
    skills: ["SEO", "Analytics", "Paid Ads"],
  },
];

const FeaturedJobs = () => {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-[#6BFF6B] font-medium">
            🔥 Featured Opportunities
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Find Your Next Opportunity
          </h2>

          <p className="mt-6 text-white/60 max-w-3xl mx-auto leading-8">
            Explore handpicked opportunities from verified companies hiring
            across Web3, software engineering, design, marketing, finance and
            more.
          </p>
        </motion.div>

        {/* Job Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-16">
          {jobs.map((job, index) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-3xl border border-white/10 bg-[#0A0A0A] p-8 hover:border-[#009C00]/60 hover:-translate-y-2 transition-all duration-300"
            >
              {/* Company Logo */}
              <div className="w-16 h-16 rounded-2xl bg-[#009C00]/15 flex items-center justify-center">
                <FaBriefcase className="text-[#6BFF6B] text-2xl" />
              </div>

              {/* Title */}
              <h3 className="mt-8 text-2xl font-bold text-white">
                {job.title}
              </h3>

              <p className="mt-2 text-[#6BFF6B] font-medium">
                {job.company}
              </p>

              {/* Meta */}
              <div className="flex flex-wrap gap-4 mt-6 text-sm text-white/60">
                <span className="flex items-center gap-2">
                  <FaMapMarkerAlt />
                  {job.location}
                </span>

                <span className="flex items-center gap-2">
                  <FaClock />
                  {job.type}
                </span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-3 mt-8">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-white/5 border border-white/10 px-4 py-2 text-sm text-white/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Salary */}
              <div className="mt-8">
                <p className="text-white/50 text-sm">Salary</p>

                <p className="text-[#6BFF6B] text-xl font-bold mt-1">
                  {job.salary}
                </p>
              </div>

              {/* Button */}
              <button className="mt-8 w-full rounded-xl bg-[#009C00] px-6 py-4 font-semibold text-white hover:bg-green-700 transition flex items-center justify-center gap-3">
                Apply Now
                <FaArrowRight />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mt-16"
        >
          <button className="border border-[#009C00] text-[#6BFF6B] hover:bg-[#009C00] hover:text-white transition px-10 py-4 rounded-xl font-semibold">
            View All Jobs
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedJobs;