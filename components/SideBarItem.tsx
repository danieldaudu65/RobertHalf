"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import type { MenuItem } from "./SideBar";

interface SidebarItemProps {
    item: MenuItem;
    collapsed: boolean;
    open: boolean;
    onToggle: () => void;
    mobile?: boolean;
    setMobileOpen?: (open: boolean) => void;
}

export default function SidebarItem({
    item,
    collapsed,
    open,
    setMobileOpen,
    mobile,
    onToggle,
}: SidebarItemProps) {
    const pathname = usePathname();

    // Parent active state
    const isActive =
        item.href === pathname ||
        item.children?.some((child) => pathname.startsWith(child.href));

    // ==========================
    // NORMAL LINK
    // ==========================
    if (!item.hasChildren) {
        return (
            <Link
                href={item.href!}
                onClick={() => {
                    if (mobile) {
                        setMobileOpen?.(false);
                    }
                }}
                className={`flex items-center rounded-xl px-4 py-3 transition-all duration-200 ${collapsed ? "justify-center" : "gap-4"
                    } ${isActive
                        ? "bg-main text-white"
                        : "text-main hover:bg-gray-100"
                    }`}
            >
                <div>{item.icon}</div>

                <AnimatePresence>
                    {!collapsed && (
                        <motion.span
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -8 }}
                            className="font-medium whitespace-nowrap"
                        >
                            {item.title}
                        </motion.span>
                    )}
                </AnimatePresence>
            </Link>
        );
    }

    // ==========================
    // EXPANDABLE MENU
    // ==========================
    return (
        <div>
            <button
                onClick={onToggle}
                className={`w-full flex items-center rounded-xl px-4 py-3 transition-all duration-200 ${collapsed ? "justify-center" : "justify-between"
                    } ${isActive
                        ? "bg-main text-white"
                        : "text-main  hover:bg-gray-100"
                    }`}
            >
                <div className="flex items-center gap-4">
                    {item.icon}

                    <AnimatePresence>
                        {!collapsed && (
                            <motion.span
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -8 }}
                                className="font-medium  whitespace-nowrap"
                            >
                                {item.title}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>

                {!collapsed && (
                    <motion.div
                        animate={{
                            rotate: open ? 180 : 0,
                        }}
                        transition={{
                            duration: 0.2,
                        }}
                    >
                        <FaChevronDown size={12} color="black" />
                    </motion.div>
                )}
            </button>

            {/* Children */}
            <AnimatePresence>
                {open && !collapsed && (
                    <motion.div
                        initial={{
                            height: 0,
                            opacity: 0,
                        }}
                        animate={{
                            height: "auto",
                            opacity: 1,
                        }}
                        exit={{
                            height: 0,
                            opacity: 0,
                        }}
                        transition={{
                            duration: 0.25,
                        }}
                        className="overflow-hidden"
                    >
                        <div className="ml-10 mt-2 space-y-1 border-l border-gray-200 pl-4">
                            {item.children?.map((child) => {
                                const active = pathname === child.href;

                                return (
                                    <Link
                                        key={child.href}
                                        href={child.href}
                                        onClick={() => {
                                            if (mobile) {
                                                setMobileOpen?.(false);
                                            }
                                        }}
                                        className={`block rounded-lg px-3 py-2 text-sm transition ${active
                                            ? "bg-main text-white"
                                            : "text-gray-600 hover:bg-gray-100"
                                            }`}
                                    >
                                        {child.title}
                                    </Link>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}