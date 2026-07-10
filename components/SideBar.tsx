"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft } from "react-icons/fa";
import { FiCornerDownRight } from "react-icons/fi";
import { MdAdminPanelSettings } from "react-icons/md";
import SidebarItem from "./SideBarItem";
import {
    FaHome,
    FaUsers,
    FaTasks,
    FaCog,
    FaSignOutAlt,
} from "react-icons/fa";
import { FiHome } from "react-icons/fi";
import { RiAdminLine } from "react-icons/ri";
import { IoIosLogOut } from "react-icons/io";
import { FaBarsStaggered } from "react-icons/fa6";

import { getInitials } from "@/functions/getInitials";
import { IoWarningOutline } from "react-icons/io5";





export interface MenuItem {
    title: string;
    href?: string;
    icon: React.ReactNode;
    hasChildren?: boolean;
    children?: {
        title: string;
        href: string;
    }[];
}


interface SidebarProps {
    mobile?: boolean;
    mobileOpen?: boolean;
    setMobileOpen?: (open: boolean) => void;
}

const menu: MenuItem[] = [
    {
        title: "Home",
        href: "/",
        icon: <FiHome size={20} />,
    },
    {
        title: "Administrators",
        icon: <RiAdminLine size={20} />,
        hasChildren: true,
        children: [
            {
                title: "All Administrators",
                href: "/administrators",
            },
            {
                title: "Roles",
                href: "/administrators/roles",
            },
            {
                title: "Permissions",
                href: "/administrators/permissions",
            },
        ],
    },
    {
        title: "Assignments",
        icon: <IoWarningOutline size={20} />,
        hasChildren: true,
        children: [
            {
                title: "All Assignments",
                href: "/assignments",
            },
            {
                title: "Pending",
                href: "/assignments/pending",
            },
            {
                title: "Completed",
                href: "/assignments/completed",
            },
        ],
    },
    // {
    //     title: "Settings",
    //     href: "/settings",
    //     icon: <FaCog size={20} />,
    // },
];

export default function Sidebar({
    mobile = false,
    mobileOpen = false,
    setMobileOpen,
}: SidebarProps) {

    const [collapsed, setCollapsed] = useState(false);

    // Accordion state
    const [openMenu, setOpenMenu] = useState<string | null>(null);

    const toggleMenu = (title: string) => {
        setOpenMenu((prev) => (prev === title ? null : title));
    };

    useEffect(() => {
        const container = document.getElementById("dashboard-scroll");

        if (!container) return;

        const handleScroll = () => {
            const shouldCollapse = container.scrollLeft > 120;

            setCollapsed((prev) =>
                prev !== shouldCollapse ? shouldCollapse : prev
            );
        };

        container.addEventListener("scroll", handleScroll);

        return () => {
            container.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <motion.aside
            initial={false}
            animate={
                mobile
                    ? {
                        x: mobileOpen ? 0 : "-100%",
                    }
                    : {
                        width: collapsed ? 80 : 280,
                    }
            }
            transition={{
                duration: 0.3,
            }}
            className={`
    bg-white
    border-r
    shadow-xl
    flex
    flex-col
    h-dvh
    overflow-hidden

    ${mobile
                    ? "fixed inset-y-0 left-0 z-50 w-72 lg:hidden"
                    : "hidden lg:flex"
                }
  `}
        >
            {/* HEADER */}
            <div className="px-6 py-4 flex items-start justify-between">
                <AnimatePresence mode="wait">
                    {!collapsed && (
                        <motion.div
                            key="header"
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -15 }}
                            transition={{ duration: 0.2 }}
                            className="flex flex-col"
                        >
                            <h2 className="text-2xl font-bold text-main">
                                My App
                            </h2>

                            <span className="mt-8 font-semibold text-lg">
                                Parent Company
                            </span>

                            <div className="flex items-center gap-2 mt-4 text-black/70">
                                <FiCornerDownRight />
                                <span>Sub Company</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="rounded-lg mt-1 p-2  hover:bg-gray-100"
                >
                    <motion.div
                        animate={{
                            rotate: collapsed ? 180 : 0,
                        }}
                        transition={{
                            duration: 0.25,
                        }}
                    >
                        <FaChevronLeft className="text-black/70" />
                    </motion.div>
                </button>
            </div>

            {!collapsed && (
                <div className="mx-auto mt-4 h-px w-[85%] bg-black/30" />
            )}

            {/* MENU */}
            <nav className="flex-1 min-h-0 mt-6 overflow-y-auto px-3">
                <div className="space-y-2">
                    {menu.map((item) => (
                        <SidebarItem
                            key={item.title}
                            item={item}
                            collapsed={collapsed}
                            open={openMenu === item.title}
                            onToggle={() => toggleMenu(item.title)}
                            mobile={mobile}
                            setMobileOpen={setMobileOpen}
                        />
                    ))}
                </div>
            </nav>
            {/* Footer */}
            {/* Footer */}
            <div className="border-t w- border-black/10 p-4">
                <div
                    className={`flex items-center ${collapsed ? "justify-center" : "justify-between"
                        }`}
                >
                    <AnimatePresence mode="wait">
                        {!collapsed ? (
                            <motion.div
                                key="expanded-footer"
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 15 }}
                                transition={{ duration: 0.2 }}
                                className="flex items-center justify-between w-full"
                            >
                                {/* Admin Info */}
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-main text-black">
                                        {getInitials("Success", "Daniel")}
                                    </div>

                                    <div className="leading-tight">
                                        <h4 className="font-semibold text-black">
                                            Daniel Success
                                        </h4>
                                        <p className="text-sm mt-3 text-gray-500">
                                            Admin
                                        </p>

                                    </div>
                                </div>

                                {/* Logout */}
                                <button
                                    className="rounded-xl p-2 text-main transition hover:bg-red-50"
                                    title="Logout"
                                >
                                    <IoIosLogOut size={18} />
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="collapsed-footer"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <button
                                    className="rounded-xl p-2 text-red-500 transition hover:bg-red-50"
                                    title="Logout"
                                >
                                    <IoIosLogOut size={18} />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.aside>
    );
}