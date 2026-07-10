"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="relative min-h-[820px] overflow-hidden bg-[#151A1E]">
      {/* Background Image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0"
      >
        <Image
          src="https://s7d9.scene7.com/is/image/roberthalfintl/hr6_1923577088_v4-1:Small-2x?fmt=webp-alpha"
          alt="Hero"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#151A1E]/30 to-[#151A1E]" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[720px] max-w-7xl items-end px-6 pb-20 lg:pb-28">
        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-left text-4xl font-light leading-tight text-white md:text-6xl lg:text-7xl"
          >
            <span className="font-bold">Anything's</span>{" "}
            <span className="font-bold">Possible</span>
            <br />
            When You Have The
            <br />
            <span className="font-bold">Talent</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-8 max-w-3xl text-left text-lg leading-8 text-white/90"
          >
            Find skilled candidates, discover in-demand jobs and explore
            solutions that help businesses and professionals do their best
            work.
          </motion.p>

          {/* Buttons */}
          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex flex-col gap-4 sm:flex-row"
          >
            <Link href="/contact">
              <button className="w-full rounded-full bg-[#cc0033] px-10 py-4 font-semibold text-white transition hover:bg-[#a8002a] sm:w-auto">
                Apply for a Remote Job
              </button>
            </Link>

            <Link href="/contact">
              <button className="w-full rounded-full border border-white/20 bg-white px-10 py-4 font-semibold text-black backdrop-blur transition hover:border-[#0057B8] hover:text-[#0057B8] sm:w-auto">
                Find Talent
              </button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;