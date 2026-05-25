"use client";
import React, { useState } from "react";


const menuItems = [
    { name: "Personal Loan", href: "/services/personal-loan" },
    { name: "Business Loan", href: "/services/business-loan" },
    { name: "Home Loan", href: "/services/home-loan" },
    { name: "Car Loan", href: "/services/car-loan" },
    { name: "Over Draft", href: "/services/over-draft" },
    { name: "Credit Card", href: "/services/credit-card" },
    { name: "Gold Loan", href: "/services/gold-loan" },
    { name: "Fixed Deposits", href: "/services/fixed-deposits" },
];

const Header: React.FC = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (
        <header className="fixed top-0 left-0 w-full flex items-center justify-between px-4 md:px-20 bg-white/80 backdrop-blur shadow z-50">
            <div className="flex items-center">
                <a href="/"><img src="/logo.png" alt="Loansneed Logo" className="h-25 w-auto mr-4" /></a>
            </div>
            {/* Desktop Menu */}
            <nav className="hidden md:flex gap-6 ml-8">
                {menuItems.map((item) => (
                    <a key={item.name} href={item.href} className="text-gray-700 hover:text-green-600 font-medium">
                        {item.name}
                    </a>
                ))}
            </nav>
            <div className="flex gap-2">
                <a href="tel:+917827284932" className="rounded p-2">
                    <img src="/call.png" alt="Call" className="h-12 w-12" />
                </a>
                <a href="https://wa.me/7827284932" className="rounded p-2">
                    <img src="/whatsapp.png" alt="WhatsApp" className="h-12 w-12" />
                </a>
                {/* Hamburger for mobile */}
                <button
                    className="md:hidden bg-gray-100 rounded p-2 ml-2"
                    onClick={() => setSidebarOpen(true)}
                    aria-label="Open menu"
                >
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-gray-700"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
                </button>
            </div>
            {/* Mobile Sidebar */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex">
                    <div className="bg-white w-64 h-[100vh] p-6 flex flex-col">
                        <button
                            className="self-end mb-6"
                            onClick={() => setSidebarOpen(false)}
                            aria-label="Close menu"
                        >
                            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-gray-700"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                        </button>
                        <nav className="flex flex-col gap-4">
                            {menuItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="text-gray-700 hover:text-green-600 font-medium text-lg"
                                    onClick={() => setSidebarOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))}
                        </nav>
                        <div className="mt-auto flex gap-2">
                            <a href="tel:+917827284932" className="rounded p-2">
                                <img src="/call.png" alt="Call" className="h-12 w-12" />
                            </a>
                            <a href="https://wa.me/7827284932" className="rounded p-2">
                                <img src="/whatsapp.png" alt="WhatsApp" className="h-12 w-12" />
                            </a>
                        </div>
                    </div>
                    <div className="flex-1" onClick={() => setSidebarOpen(false)} />
                </div>
            )}
        </header>
    );
};

export default Header;
