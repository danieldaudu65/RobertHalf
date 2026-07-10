"use client";

import GuideItem from "@/components/GuideItem";
import { Guides } from "@/data/Guide";
import { FaChevronRight } from "react-icons/fa";

export default function Landing() {
    return (
        <div className="space-y-8">
            <div className="rounded-full border text-main font-bold border-black/10 bg-white px-5 py-4 shadow-lg">
                Home
            </div>


            <section className="space-y-6 border p-8 border-black/10 shadow-sm rounded-xl md:mx-6 xl:m-18">
                <div className="flex justify-between">

                    <div>
                        <h1 className="lg:text-3xl font-bold">
                            Learning Guides
                        </h1>
                    </div>
                    <div className="p-1  flex items-center gap-2 justify-center">
                        <h1 className="text- text-main  font-bold">
                            View more
                        </h1>
                        <FaChevronRight className="font-bold text-sm mt-1 text-main" />
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {Guides.map((guide) => (
                        <GuideItem key={guide.id} guide={guide} />
                    ))}
                </div>
            </section>
        </div>
    );
}