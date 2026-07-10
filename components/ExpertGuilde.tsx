"use client";

import GuideItem from "@/components/GuideItem";
import { Guides } from "@/data/Guide";

export default function Expert() {
    return (
        <div className="space-y-8 mt-24">


            <section className="space-y-6 border p-8 border-black/10 shadow-sm rounded-xl md:mx-6 xl:m-18">
                <div>
                    <h1 className="text-3xl font-bold">
                        Expert Guides
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Browse all available guides and tutorials.
                    </p>
                </div>

                <div className="grid gap-6  xl:grid-cols-3">
                    {Guides.map((guide) => (
                        <GuideItem key={guide.id} guide={guide} />
                    ))}
                </div>
            </section>
        </div>
    );
}