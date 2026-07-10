import { useState } from "react";
import { motion } from "framer-motion";
import {
    FiSearch,
    FiMapPin,
} from "react-icons/fi";

const SearchSection = () => {
    const [activeTab, setActiveTab] = useState<"job" | "talent">("job");

    return (
        <section className="bg-[#F7F7F7] py-16">

            <div className="max-w-7xl mx-auto px-6">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden"
                >

                    {/* Tabs */}

                    <div className="flex border-b">

                        <button
                            onClick={() => setActiveTab("job")}
                            className={`flex-1 py-5 font-semibold transition ${activeTab === "job"
                                ? "bg-[#009C00] text-white"
                                : "bg-white text-gray-700 hover:bg-gray-100"
                                }`}
                        >
                            Find a Job
                        </button>

                        <button
                            onClick={() => setActiveTab("talent")}
                            className={`flex-1 py-5 font-semibold transition ${activeTab === "talent"
                                ? "bg-[#009C00] text-white"
                                : "bg-white text-gray-700 hover:bg-gray-100"
                                }`}
                        >
                            Find Talent
                        </button>

                    </div>

                    {/* Search */}

                    <div className="p-8">

                        <h2 className="text-3xl font-bold text-gray-900">

                            {activeTab === "job"
                                ? "Search Jobs"
                                : "Find Skilled Professionals"}

                        </h2>

                        <p className="text-gray-500 mt-2">

                            {activeTab === "job"
                                ? "Search thousands of opportunities."
                                : "Hire experienced professionals quickly."}

                        </p>

                        <div className="grid lg:grid-cols-3 gap-5 mt-10">

                            {/* Search */}

                            <div className="flex items-center border rounded-xl px-4">

                                <FiSearch
                                    className="text-gray-400"
                                    size={20}
                                />

                                <input
                                    type="text"
                                    placeholder={
                                        activeTab === "job"
                                            ? "Job title, keyword or company"
                                            : "Skill, role or profession"
                                    }
                                    className="w-full p-4 outline-none"
                                />

                            </div>

                            {/* Location */}

                            <div className="flex items-center border rounded-xl px-4">

                                <FiMapPin
                                    className="text-gray-400"
                                    size={20}
                                />

                                <input
                                    type="text"
                                    placeholder="City or Remote"
                                    className="w-full p-4 outline-none"
                                />

                            </div>

                            {/* Button */}

                            <button className="rounded-xl bg-[#009C00] hover:bg-green-700 transition text-white font-semibold">

                                {activeTab === "job"
                                    ? "Search Jobs"
                                    : "Find Talent"}

                            </button>

                        </div>

                    </div>

                </motion.div>

            </div>

        </section>
    );
};

export default SearchSection;