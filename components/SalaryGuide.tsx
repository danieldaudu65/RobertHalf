import { motion } from "framer-motion";
import { FaArrowRight, FaChartLine } from "react-icons/fa";

const SalaryGuide = () => {
    return (
        <section className="py-24 bg-[#050505]">
            <div className="max-w-7xl mx-auto px-6">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#0D0D0D] via-[#111111] to-[#0D0D0D]"
                >

                    {/* Background Glow */}
                    <div className="absolute right-0 top-0 w-80 h-80 bg-[#009C00]/20 blur-[120px] rounded-full" />

                    <div className="relative grid lg:grid-cols-2 gap-12 items-center p-10 lg:p-16">

                        {/* Left */}
                        <div>

                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#009C00]/15 border border-[#009C00]/20 text-[#6BFF6B] font-medium">
                                <FaChartLine />
                                2026 Career Guide
                            </div>

                            <h2 className="text-4xl md:text-5xl font-bold text-white mt-8 leading-tight">
                                Explore Salary Trends & Career Insights
                            </h2>

                            <p className="text-white/65 leading-8 text-lg mt-6 max-w-xl">
                                Stay ahead with up-to-date salary benchmarks,
                                hiring trends, and expert career insights to
                                help you make smarter decisions whether you're
                                hiring talent or searching for your next role.
                            </p>

                            <button className="mt-10 inline-flex items-center gap-3 bg-[#009C00] hover:bg-green-700 transition px-8 py-4 rounded-xl text-white font-semibold">
                                Download Guide
                                <FaArrowRight />
                            </button>

                        </div>

                        {/* Right */}
                        <div className="grid grid-cols-2 gap-5">

                            <div className="bg-[#111] border border-white/10 rounded-2xl p-6">
                                <h3 className="text-[#6BFF6B] text-5xl font-bold">
                                    ₦420k
                                </h3>

                                <p className="text-white mt-4 font-medium">
                                    Average Monthly Tech Salary
                                </p>

                                <p className="text-white/50 text-sm mt-2">
                                    Based on current industry data.
                                </p>
                            </div>

                            <div className="bg-[#111] border border-white/10 rounded-2xl p-6">
                                <h3 className="text-[#6BFF6B] text-5xl font-bold">
                                    +38%
                                </h3>

                                <p className="text-white mt-4 font-medium">
                                    Hiring Growth
                                </p>

                                <p className="text-white/50 text-sm mt-2">
                                    Demand continues to rise across tech roles.
                                </p>
                            </div>

                            <div className="bg-[#111] border border-white/10 rounded-2xl p-6">
                                <h3 className="text-[#6BFF6B] text-5xl font-bold">
                                    500+
                                </h3>

                                <p className="text-white mt-4 font-medium">
                                    Companies Hiring
                                </p>

                                <p className="text-white/50 text-sm mt-2">
                                    Verified employers on BlockHub.
                                </p>
                            </div>

                            <div className="bg-[#111] border border-white/10 rounded-2xl p-6">
                                <h3 className="text-[#6BFF6B] text-5xl font-bold">
                                    90%
                                </h3>

                                <p className="text-white mt-4 font-medium">
                                    Employer Satisfaction
                                </p>

                                <p className="text-white/50 text-sm mt-2">
                                    Businesses continue hiring through us.
                                </p>
                            </div>

                        </div>

                    </div>

                </motion.div>
            </div>
        </section>
    );
};

export default SalaryGuide;