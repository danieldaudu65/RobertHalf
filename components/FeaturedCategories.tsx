import { motion } from "framer-motion";
import {
    FaCode,
    FaPaintBrush,
    FaBullhorn,
    FaChartLine,
    FaShieldAlt,
    FaCube,
    FaArrowRight,
} from "react-icons/fa";

const categories = [
    {
        title: "Web3",
        jobs: "420 Jobs",
        icon: FaCube,
    },
    {
        title: "Software Development",
        jobs: "1,280 Jobs",
        icon: FaCode,
    },
    {
        title: "UI / UX Design",
        jobs: "310 Jobs",
        icon: FaPaintBrush,
    },
    {
        title: "Marketing",
        jobs: "680 Jobs",
        icon: FaBullhorn,
    },
    {
        title: "Finance",
        jobs: "240 Jobs",
        icon: FaChartLine,
    },
    {
        title: "Cyber Security",
        jobs: "190 Jobs",
        icon: FaShieldAlt,
    },
];

const FeaturedCategories = () => {
    return (
        <section className="py-24 bg-black">
            <div className="max-w-7xl mx-auto px-6">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <p className="text-[#6BFF6B] font-medium">
                        Browse Opportunities
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
                        Explore Popular Categories
                    </h2>

                    <p className="text-white/60 max-w-2xl mx-auto mt-6 leading-8">
                        Discover thousands of opportunities across the fastest
                        growing industries. Find work that matches your skills
                        or hire professionals with confidence.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

                    {categories.map((category, index) => {

                        const Icon = category.icon;

                        return (

                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group bg-[#0A0A0A] border border-white/10 rounded-3xl p-8 hover:border-[#009C00]/50 hover:-translate-y-2 transition-all duration-300"
                            >

                                <div className="w-16 h-16 rounded-2xl bg-[#009C00]/15 flex items-center justify-center">

                                    <Icon className="text-[#6BFF6B] text-2xl" />

                                </div>

                                <h3 className="text-white text-2xl font-bold mt-8">
                                    {category.title}
                                </h3>

                                <p className="text-white/60 mt-3">
                                    {category.jobs} Available
                                </p>

                                <button className="mt-8 flex items-center gap-3 text-[#6BFF6B] font-semibold group-hover:gap-5 transition-all">
                                    Explore
                                    <FaArrowRight />
                                </button>

                            </motion.div>

                        );

                    })}

                </div>

            </div>
        </section>
    );
};

export default FeaturedCategories;