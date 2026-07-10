"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Find Jobs", href: "/contact" },
  { label: "Hire Talent", href: "/contact" },
  { label: "Consulting Solutions", href: "/contact" },
  { label: "Discover Insights", href: "/contact" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const logoSrc = scrolled
    ? "https://resources.roberthalfonline.com/rhcl/images/rh-logo-gbl-en-rgb-rev-light.svg"
    : "https://resources.roberthalfonline.com/rhcl/images/rh-logo-gbl-en-rgb-rev-dark.svg";

  const navTextClass = scrolled ? "text-black" : "text-white";

  const hamburgerClass =
    open || scrolled ? "bg-black" : "bg-white";

  const headerClass = scrolled
    ? "bg-white shadow-md"
    : "bg-transparent";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerClass}`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          {open && <div />}

          {!open && (
            <Link href="/">
              <Image
                src={logoSrc}
                alt="Logo"
                width={120}
                height={30}
                className="h-5 w-auto"
                priority
              />
            </Link>
          )}

          <nav className="hidden items-center gap-10 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`${navTextClass} transition hover:text-[#cc0033]`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Animated Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="relative z-[60] h-8 w-8 lg:hidden"
          >
            <motion.span
              animate={{
                rotate: open ? 45 : 0,
                y: open ? 8 : 0,
              }}
              transition={{ duration: 0.3 }}
              className={`absolute left-0 top-1 block h-[2px] w-8 ${hamburgerClass}`}
            />

            <motion.span
              animate={{
                opacity: open ? 0 : 1,
              }}
              transition={{ duration: 0.2 }}
              className={`absolute left-0 top-4 block h-[2px] w-8 ${hamburgerClass}`}
            />

            <motion.span
              animate={{
                rotate: open ? -45 : 0,
                y: open ? -8 : 0,
              }}
              transition={{ duration: 0.3 }}
              className={`absolute left-0 top-7 block h-[2px] w-8 ${hamburgerClass}`}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-40 bg-white"
          >
            {/* Top Bar */}
            <div className="flex h-20 items-center justify-between px-6">
              <Link href="/" onClick={() => setOpen(false)}>
                <Image
                  src={logoSrc}
                  alt="Logo"
                  width={120}
                  height={30}
                  className="h-5 w-auto"
                />
              </Link>

              <div className="w-8" />
            </div>

            {/* Menu */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
              className="flex h-[calc(100vh-80px)] flex-col justify-center space-y-8 px-10"
            >
              {navLinks.map((item) => (
                <motion.div
                  key={item.label}
                  variants={{
                    hidden: {
                      opacity: 0,
                      x: -40,
                    },
                    show: {
                      opacity: 1,
                      x: 0,
                    },
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-4xl font-bold text-gray-900 transition hover:text-[#cc0033]"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}