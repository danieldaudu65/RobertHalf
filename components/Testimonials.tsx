"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    quote:
      "Anyone searching knows how hard it is to find a position that aligns with your goals. They connected me with the perfect job.",
    role: "Sales Assistant",
  },
  {
    quote:
      "Robert Half was able to get the person we needed to do the project in less than a week.",
    role: "Billing Analyst",
  },
  {
    quote:
      "I am in a position that fits me. Robert Half is making working from home so much easier. The support is amazing.",
    role: "Customer Service Representative",
  },
  {
    quote:
      "Exceptionally professional, efficient, and effective. Even with the challenging market, they have done everything in their power to help us.",
    role: "Human Resources Director",
  },
  {
    quote:
      "I've worked with recruiters across several placements and am always impressed with their enthusiasm, empathy and communication.",
    role: "Graphic Designer",
  },
  {
    quote:
      "Robert Half understood our expectations and brought me unicorn candidates — the kind who get rave reviews by colleagues in their first week.",
    role: "Chief Client Officer",
  },
  {
    quote:
      "They led me to a company where I landed a permanent role! I felt so supported by Robert Half.",
    role: "Administrative Coordinator",
  },
  {
    quote:
      "Our workload changes. It's great to know Robert Half has talented people at the ready. Flexible staffing without all the fluff.",
    role: "Online Marketing Manager",
  },
  {
    quote:
      "Because of Robert Half, I landed a job that fits my career aspirations from both a personal and professional perspective.",
    role: "Design Manager",
  },
  {
    quote:
      "Their communication is top notch. They always keep me in the know and make it easy to ask questions.",
    role: "Help Desk Analyst",
  },
  {
    quote:
      "The skill of the candidates has been exceptional. So exceptional that we've hired two of them to work for us on a full-time basis.",
    role: "Personnel Administrator",
  },
  {
    quote:
      "The people at Robert Half have been the most efficient, dignified and productive in comparison to other firms.",
    role: "Desktop Support Analyst",
  },
  {
    quote:
      "I've worked with Robert Half over two separate organizations and have been 100% satisfied with their work.",
    role: "IT Director",
  },
  {
    quote:
      "Excellent attention to detail in assessing our needs and offering a wide variety of candidates.",
    role: "Office Manager",
  },
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
    },
    [
      Autoplay({
        delay: 6000,
        stopOnInteraction: false,
      }),
    ]
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">

        <h2 className="mb-16 text-center text-5xl font-light text-gray-900">
          Explore Testimonials
        </h2>

        <div className="relative">

        

          {/* Embla */}
          <div
            className="overflow-hidden bg-white"
            ref={emblaRef}
          >
            <div className="-mx-4 flex items-stretch">
              {testimonials.map((item, index) => (
                <div
                  key={index}
                  className="flex   min-w-0 flex-[0_0_100%] items-stretch px-4"
                >
                  <div className="flex min-h-[340px] w-full flex-col rounded-3xl border border-gray-200 bg-white p-10 shadow-xl lg:min-h-[360px] lg:p-16">
                    {/* <FaQuoteLeft className="mb-8 text-6xl text-[#0057B8]/20" /> */}

                    <p className="text-xl leading-9 text-black/40 lg:text-2xl">
                      "{item.quote}"
                    </p>

                    <p className="mt-auto pt-10 text-lg font-semibold text-gray-900">
                      — {item.role}
                    </p>

                  </div>
                </div>
              ))}

            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={scrollPrev}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 bg-white transition-all duration-300 hover:border-[#0057B8] hover:text-[#0057B8]"
            >
              <HiChevronLeft className="text-2xl text-black/40" />
            </button>

            <button
              onClick={scrollNext}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-300 bg-white transition-all duration-300 hover:border-[#0057B8] hover:text-[#0057B8]"
            >
              <HiChevronRight className="text-2xl text-black/40" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}