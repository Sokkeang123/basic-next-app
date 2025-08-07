'use client';

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuItem } from "@/components/header/Menu";

export default function NavbarComponent() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname(); // Get current URL path

    return (
        <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 text-white text-2xl font-bold">
                        MyBrand
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-6 text-white font-medium">
                        {MenuItem.map((item, index) => {
                            const isActive = pathname === item.path;
                            return (
                                <Link
                                    key={index}
                                    href={item.path}
                                    className={`${
                                        isActive ? "text-blue-500" : "text-white"
                                    } text-xl font-bold hover:text-yellow-300 transition`}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Desktop Button */}
                    <div className="hidden md:block">
                        <a
                            href="#"
                            className="bg-white text-indigo-700 px-4 py-2 rounded-xl hover:bg-yellow-300 transition-all font-semibold"
                        >
                            Get Started
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white focus:outline-none text-2xl"
                        >
                            ☰
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden px-4 pb-4 space-y-2 text-white font-medium">
                    {MenuItem.map((item, index) => {
                        const isActive = pathname === item.path;
                        return (
                            <Link
                                key={index}
                                href={item.path}
                                className={`block ${
                                    isActive ? "text-blue-600" : "text-white"
                                } hover:text-yellow-300 transition`}
                            >
                                {item.name}
                            </Link>
                        );
                    })}
                    <a
                        href="#"
                        className="block bg-white text-indigo-700 text-center px-4 py-2 rounded-xl hover:bg-yellow-300 transition-all font-semibold mt-2"
                    >
                        Get Started
                    </a>
                </div>
            )}
        </nav>
    );
}
