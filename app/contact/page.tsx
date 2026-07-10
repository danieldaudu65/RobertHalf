"use client";

import Image from "next/image";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
} from "react-icons/fi";

const page = () => {
  return (
    <main className="bg-gray-50">
      {/* Hero */}
      <section className="relative h-[520px] overflow-hidden">
        <Image
          src="https://s7d9.scene7.com/is/image/roberthalfintl/hr6_1923577088_v4-1:Small-2x?fmt=webp-alpha"
          alt="Contact Hero"
          fill
          priority
          className="object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#151A1E]/20 to-[#151A1E]" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-6 pb-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-light text-white lg:text-7xl">
              Contact <span className="font-bold">Us</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-white/90">
              Whether you're looking for talent, searching for your next
              opportunity, or need assistance using our platform, we're here
              to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="pb-24">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-sm lg:p-12">
          <h2 className="text-3xl font-semibold text-gray-900">
            Reach Us
          </h2>

          <p className="mt-4 text-gray-600">
            Have a question about a job application, hiring, partnerships,
            or your account? Fill out the form below and your email app
            will open with all the information ready to send.
          </p>

          <form
            action="mailto:moxana.recruiters@proton.me"
            method="post"
            encType="text/plain"
            className="mt-10 space-y-6"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <input
                type="text"
                name="Full Name"
                placeholder="Full Name"
                required
                className="rounded-xl border border-gray-300 p-4 outline-none focus:border-[#0057B8]"
              />

              <input
                type="email"
                name="Email"
                placeholder="Email Address"
                required
                className="rounded-xl border border-gray-300 p-4 outline-none focus:border-[#0057B8]"
              />
            </div>

          

            <textarea
              rows={7}
              name="Message"
              placeholder="How can we help you?"
              required
              className="w-full rounded-xl border border-gray-300 p-4 outline-none focus:border-[#0057B8]"
            />

            <button
              type="submit"
              className="rounded-xl bg-[#0057B8] px-8 py-4 font-medium text-white transition hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <FiMail className="mb-4 text-3xl text-[#0057B8]" />

            <h3 className="text-lg font-semibold">Email</h3>

            <p className="mt-3 text-gray-600 break-all">
              danieldaudu@example.com
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <FiPhone className="mb-4 text-3xl text-[#0057B8]" />

            <h3 className="text-lg font-semibold">Phone</h3>

            <p className="mt-3 text-gray-600">
              +234 800 000 0000
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <FiMapPin className="mb-4 text-3xl text-[#0057B8]" />

            <h3 className="text-lg font-semibold">Address</h3>

            <p className="mt-3 text-gray-600">
              Lagos, Nigeria
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 shadow-sm">
            <FiClock className="mb-4 text-3xl text-[#0057B8]" />

            <h3 className="text-lg font-semibold">Office Hours</h3>

            <p className="mt-3 text-gray-600">
              Monday - Friday
              <br />
              9:00 AM - 5:00 PM
            </p>
          </div>
        </div>
      </section>


    </main>
  );
};

export default page;