import Link from "next/link";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#151a1e]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Services */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Services
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contract Talent
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Permanent Talent
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Consulting Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Areas of Expertise
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Finance & Accounting
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Technology
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Marketing & Creative
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Legal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Administrative & Customer Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Resources & Tools
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Discover Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Invoice
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Job Directory
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Salary Guide
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Time Reports
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Create a Job Alert
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              About
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  About Robert Half
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Careers With Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Locations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Investor Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Press
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Supplier Relations
                </Link>
              </li>
            </ul>
          </div>

          {/* Logo & Social */}
          <div>
            <img
              src="https://resources.roberthalfonline.com/rhcl/images/rh-monogram.svg"
              alt="Robert Half"
            />

            <div className="mt-6 flex gap-3">
              {[
                FaFacebookF,
                FaLinkedinIn,
                FaXTwitter,
                FaYoutube,
                FaInstagram,
              ].map((Icon, index) => (
                <Link
                  key={index}
                  href="/contact"
                  className="rounded-full border border-white/20 p-3 text-white transition hover:border-[#0057B8] hover:bg-[#0057B8]"
                >
                  <Icon />
                </Link>
              ))}
            </div>

            <div className="mt-8 text-gray-300">
              United States (English)
            </div>

            <Link
              href="/contact"
              className="mt-3 inline-block font-medium text-[#4da3ff] transition hover:underline"
            >
              Select a region and language
            </Link>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 text-sm text-gray-400 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-6">
              <Link href="/contact" className="transition hover:text-white">
                Fraud Alert
              </Link>

              <Link href="/contact" className="transition hover:text-white">
                Government Notice
              </Link>

              <Link href="/contact" className="transition hover:text-white">
                Privacy Notice
              </Link>

              <Link href="/contact" className="transition hover:text-white">
                Terms of Use
              </Link>

              <Link href="/contact" className="transition hover:text-white">
                Cookies Settings
              </Link>
            </div>

            <div className="text-gray-400 lg:text-right">
              <p>© 2026 Robert Half Inc.</p>
              <p>An Equal Opportunity Employer</p>
              <p>M/F/Disability/Veterans.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}