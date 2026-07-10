"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const trends = [
    {
        title: "2026 Salary Guide",
        description:
            "Explore the latest data for roles across 7 professional fields and what you should pay or earn in local and national markets.",
        image:
            "https://s7d9.scene7.com/is/image/roberthalfintl/rt2-1394347403?$Rectangle2-Large-1x$&fmt=webp-alpha",
    },
    {
        title: "Remote Hiring Trends",
        description:
            "Discover how companies are hiring globally and what skills are in highest demand for remote professionals.",
        image:
            "https://s7d9.scene7.com/is/image/roberthalfintl/rt2-2350002243-no-text?$Rectangle2-Large-1x$&fmt=webp-alpha",
    },
    {
        title: "Top Tech Careers",
        description:
            "Learn which technology careers are growing the fastest and the salaries professionals are earning.",
        image:
            "https://s7d9.scene7.com/is/image/roberthalfintl/rt2-2383288413?$Rectangle2-Large-1x$&fmt=webp-alpha",
    },
    {
        title: "Future Workforce",
        description:
            "See the biggest workplace trends shaping recruitment, AI adoption and digital transformation.",
        image:
            "https://s7d9.scene7.com/is/image/roberthalfintl/rt2-2557731869?$Rectangle2-Large-1x$&fmt=webp-alpha",
    },
];

const HiringTrend = () => {

    const swiperRef = useRef<SwiperType | null>(null);
    return (
        <section className="bg-white text-black py-16 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className=" font-light text-5xl tracking-wider">
                        Hiring Trends and <br /> Insights
                    </p>


                </motion.div>

                <Swiper
                    modules={[Autoplay]}
                    onSwiper={(swiper) => (swiperRef.current = swiper)}
                    loop
                    spaceBetween={30}
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        320: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                        1400: {
                            slidesPerView: 4,
                        },
                    }}
                >
                    {trends.map((item, index) => (
                        <SwiperSlide key={index}>
                            <motion.div
                                whileHover={{
                                    y: -10,
                                }}
                                className="bg-[#1C2328] rounded-3xl overflow-hidden  hover:border-[#00B900] transition-all duration-300 h-full"
                            >
                                <div className="relative h-60">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover"
                                    />

                                    <div className="absolute rounded-4xl inset-0 bg-gradient-to-t from-[#151A1E] via-transparent to-transparent" />
                                </div>

                                <div className="py-6 bg-white">

                                    <h3 className="text-black text-3xl font-bold mb-4">
                                        {item.title}
                                    </h3>

                                    <p className="text-black text-lg leading-7">
                                        {item.description}
                                    </p>

                                    {/* <button className="mt-6 text-[#6BFF6B] font-semibold hover:translate-x-2 transition-transform">
                                        Learn More →
                                    </button> */}

                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>


                <div className="flex justify-center gap-4 mt-10">

                    <button
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="w-14 h-14 rounded-full border border-gray-300 flex items-center justify-center hover:text-black/30  transition"
                    >
                        <FaChevronLeft className="text-black/50" size={16} />
                    </button>

                    <button
                        onClick={() => swiperRef.current?.slideNext()}
                        className="w-14 h-14 rounded-full border border-gray-300 flex items-center justify-center  hover:text-black/30 transition"
                    >
                        <FaChevronRight className="text-black/50" size={16} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HiringTrend;