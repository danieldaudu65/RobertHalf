"use client";

import Image from "next/image";
import Link from "next/link";
import { Guide } from "@/data/Guide";
import { FaChevronRight } from "react-icons/fa";

interface GuideItemProps {
    guide: Guide;
}

export default function GuideItem({ guide }: GuideItemProps) {
    return (
        <Link
            href={`/guides/${guide.id}`}
            className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
            {/* Image */}
            <div className="relative flex h-56 sm:h-72 w-full items-center justify-center overflow-hidden bg-[#fdf2f8]">

                <div className="relative">

                    <Image
                        src={guide.img}
                        alt={guide.topic}
                        width={60}
                        height={60}
                        className="
                            h-40
                            w-56
                            rounded-xl
                            object-cover
                            transition
                            duration-500
                            group-hover:scale-110
                            sm:h-50
                            sm:w-70
                        "
                    />

                    {/* Category */}
                    <span
                        className="
                            absolute
                            top-3
                            right-3

                            sm:-top-4
                            sm:-right-10

                            rounded-full
                            bg-main
                            px-2.5
                            py-1

                            text-[11px]
                            sm:text-xs

                            font-semibold
                            text-black
                            shadow-lg
                            whitespace-nowrap
                            transition-all
                            duration-300
                            group-hover:scale-105
                            z-10
                        "
                    >
                        {guide.category}
                    </span>

                </div>
            </div>

            {/* Content */}
            <div className="space-y-3 p-4 sm:space-y-4 sm:p-5">

                <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    {guide.topic}
                </h2>

                <p className="line-clamp-3 -mt-1 sm:-mt-3 text-sm sm:text-lg font-semibold text-gray-600">
                    {guide.desc}
                </p>

                <div className="flex items-center justify-between pt-2 sm:pt-3">

                    <span className="text-xs sm:text-sm font-semibold text-gray-500">
                        {guide.lastUpdates}
                    </span>

                    <div className="flex items-center gap-2 font-semibold text-main">
                        <FaChevronRight
                            size={14}
                            className="transition group-hover:translate-x-1 sm:w-4 sm:h-4"
                        />
                    </div>

                </div>

            </div>
        </Link>
    );
}