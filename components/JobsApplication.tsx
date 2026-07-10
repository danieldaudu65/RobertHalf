"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories } from "@/data/Jobs";
import Link from "next/link";

const JobsApplication = () => {
    const [active, setActive] = useState(0);

    return (
        <section className="overflow-hidden bg-[#f1f5f8] py-12">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <h2 className="mb-12 text-4xl font-light text-gray-900 lg:text-5xl">
                    Add specialized talent across your organization
                </h2>

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_420px] lg:items-start lg:gap-20">                    {/* LEFT */}
                    <div className="min-w-0">
                        {/* Tabs */}
                        <div className="tabs-scroll overflow-x-auto  border-gray-300 pb-2">
                            <div className="inline-flex min-w-max gap-8">
                                {categories.map((item, index) => (
                                    <button
                                        key={item.title}
                                        onClick={() => setActive(index)}
                                        className={`relative whitespace-nowrap py-4 text-base transition lg:text-lg ${active === index
                                            ? "font-semibold text-black"
                                            : "text-gray-500 hover:text-black"
                                            }`}
                                    >
                                        {item.title}

                                        {active === index && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-[#0057B8]"
                                            />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Content */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.3 }}
                                className="pt-8 lg:flex relative lg:w-[70vw]"
                            >
                                <div className="w-1/2">

                                    <p className="leading-8 text-gray-600">
                                        {categories[active].description}
                                    </p>


                                    <h3 className="mt-8 text-xl font-semibold text-black">
                                        Trending job titles
                                    </h3>

                                    <div className="mt-5 flex flex-col gap-x-6 gap-y-3">
                                        {categories[active].jobs.map((job) => (
                                            <Link
                                                key={job}
                                                href={{
                                                    pathname: "/job/application",
                                                    query: {
                                                        category: categories[active].title,
                                                        job,
                                                    },
                                                }}
                                                className="text-[#0057B8] underline underline-offset-4 hover:text-blue-700 transition"
                                            >
                                                {job}
                                            </Link>
                                        ))}
                                    </div>

                                    <button className="mt-8 font-semibold text-[#0057B8] text-lg text-left hover:underline">
                                        {categories[active].learnMore} →
                                    </button>

                                </div>

                                {/* Team Images */}
                                <div className="mt-10 flex relative items-center items-center">
                                    <div className="mt-10 lg:hidden">
                                        <div>

                                            <Image
                                                src="https://s7d9.scene7.com/is/image/roberthalfintl/sq2-1875262279?$Squircle2-Large-1x$&fmt=webp-alpha"
                                                alt=""
                                                width={72}
                                                height={72}
                                                className="h-52 w-52 rounded-4xl border-4 border-[#f1f5f8] object-cover shadow-md"
                                            />
                                        </div>

                                        <Image
                                            src="https://s7d9.scene7.com/is/image/roberthalfintl/sq1-2038401941?$Squircle1-Large-1x$&fmt=webp-alpha"
                                            alt=""
                                            width={72}
                                            height={72}
                                            className="h-34 w-34 absolute right-8 top-12 rounded-4xl border-4 border-[#f1f5f8] object-cover shadow-md"
                                        />

                                        <Image
                                            src="https://s7d9.scene7.com/is/image/roberthalfintl/sq1-2038401536?$Squircle1-Large-1x$&fmt=webp-alpha"
                                            alt=""
                                            width={72}
                                            height={72}
                                            className="h-32 w-32 absolute -bottom-12 left-48 rounded-4xl border-4 border-[#f1f5f8] object-cover shadow-md"
                                        />
                                    </div>
                                    {/* 
                                    <div className="ml-5">
                                        <p className="text-sm font-semibold text-gray-900">
                                            Trusted by hiring teams
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Helping companies build exceptional teams.
                                        </p>
                                    </div> */}
                                </div>
                                {/* RIGHT IMAGES */}
                                <div className=" hidden lg:block">
                                    <div className=" h-[420px] w-full">
                                        <Image
                                            src="https://s7d9.scene7.com/is/image/roberthalfintl/sq2-1875262279?$Squircle2-Large-1x$&fmt=webp-alpha"
                                            alt=""
                                            width={208}
                                            height={208}
                                            className="  h-72 w-82 rounded-4xl border-4 border-[#f1f5f8] object-cover shadow-md"
                                        />

                                        <Image
                                            src="https://s7d9.scene7.com/is/image/roberthalfintl/sq1-2038401941?$Squircle1-Large-1x$&fmt=webp-alpha"
                                            alt=""
                                            width={136}
                                            height={136}
                                            className="  h-42 w-42 absolute top-0 right-8 rounded-4xl border-4 border-[#f1f5f8] object-cover shadow-md"
                                        />

                                        <Image
                                            src="https://s7d9.scene7.com/is/image/roberthalfintl/sq1-2038401536?$Squircle1-Large-1x$&fmt=webp-alpha"
                                            alt=""
                                            width={88}
                                            height={88}
                                            className="  h-42 w-42 absolute bottom-24 right-0 rounded-4xl border-4 border-[#f1f5f8] object-cover shadow-md"
                                        />
                                    </div>
                                </div>

                            </motion.div>
                        </AnimatePresence>
                    </div>


                </div>
            </div>
        </section >
    );
};

export default JobsApplication;