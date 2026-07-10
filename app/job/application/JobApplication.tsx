"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FiBriefcase, FiLayers, FiMail } from "react-icons/fi";

export default function JobApplicaion() {
  const searchParams = useSearchParams();

  const category = searchParams.get("category");
  const job = searchParams.get("job");

  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="relative h-[500px] overflow-hidden">
        <Image
          src="https://s7d9.scene7.com/is/image/roberthalfintl/hr6_1923577088_v4-1:Small-2x?fmt=webp-alpha"
          alt="Job Application"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#151A1E]/30 to-[#151A1E]" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-6 pb-20">
          <div>
            <p className="mb-3 text-lg text-white/80">
              Application
            </p>

            <h1 className="max-w-4xl text-5xl font-light text-white lg:text-7xl">
              {job}
            </h1>

            <p className="mt-6 text-lg text-white/90">
              {category}
            </p>
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Left */}
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-light text-[#151A1E]">
              {job}
            </h2>

            <p className="mt-8 text-lg leading-9 text-gray-600">
              We are looking for a talented and motivated{" "}
              <strong>{job}</strong> to join our growing team.
              This opportunity is ideal for professionals who are
              passionate about delivering high-quality work while
              collaborating with experienced teams.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-600">
              Successful candidates should possess strong communication
              skills, problem-solving abilities, attention to detail,
              and a willingness to learn and grow within the company.
            </p>

            <p className="mt-6 text-lg leading-9 text-gray-600">
              If this position aligns with your career goals, we'd love
              to hear from you.
            </p>

            <div className="mt-12 rounded-3xl bg-[#f5f7f9] p-8">
              <h3 className="text-2xl text-black font-semibold">
                Job Summary
              </h3>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="flex items-center gap-4">
                  <FiBriefcase className="text-2xl text-[#0057B8]" />

                  <div>
                    <p className="text-sm text-gray-500">
                      Position
                    </p>

                    <p className="font-semibold text-black">
                      {job}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <FiLayers className="text-2xl text-[#0057B8]" />

                  <div>
                    <p className="text-sm text-gray-500">
                      Category
                    </p>

                    <p className="font-semibold text-black">
                      {category}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div>
            <div className="sticky top-28 rounded-3xl border border-gray-200 p-8 shadow-sm">
              <h3 className="text-2xl font-semibold">
                Apply for this Job
              </h3>

              <p className="mt-5 leading-8 text-gray-600">
                Interested in this opportunity? Click below to send your
                application directly to our recruitment team.
              </p>

              <a
                href={`mailto:moxana.recruiters@proton.me?subject=Application for ${job}&body=Hello,%0D%0A%0D%0AI would like to apply for the ${job} position in the ${category} department.%0D%0A%0D%0AName:%0D%0APhone:%0D%0AEmail:%0D%0A%0D%0AThank you.`}
                className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#cc0033] px-8 py-4 font-semibold text-white transition hover:bg-[#a8002a]"
              >
                <FiMail />
                Apply Now
              </a>

              <Link
                href="/contact"
                className="mt-5 block text-center font-medium text-[#0057B8] hover:underline"
              >
                Need help? Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}