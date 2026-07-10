"use client";

import { motion } from "framer-motion";

const stats = [
    {
        value: "#1",
        description:
            "on Forbes' List of America's Best Professional Recruiting Firms for 7 consecutive years",
    },
    {
        value: "2 Million+",
        description:
            "contract and permanent placements and counting",
    },
    {
        value: "300+",
        description:
            "locations to access local expertise near you, or around the world",
    },
];

const WhyRobertHalf = () => {
    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-5xl font-light text-black">
                        Why Robert Half
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-12">
                    {stats.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15 }}
                            viewport={{ once: true }}
                            className={`${index !== 0 ? "border-l-4 border-black/20 pl-10" : ""
                                }`}
                        >
                            <h3 className="text-6xl md:text-7xl font-bold text-[#cc0033]">
                                {item.value}
                            </h3>

                            <p className="mt-6 text-xl leading-9 text-gray-700">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyRobertHalf;