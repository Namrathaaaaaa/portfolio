"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    // initialize theme from localStorage or system
    const saved = typeof window !== "undefined" && localStorage.getItem("theme");
    if (saved === "dark" || (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add("dark");
      setTheme("dark");
    } else {
      document.documentElement.classList.remove("dark");
      setTheme("light");
    }
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="text-lg font-semibold text-gray-900 dark:text-white">
              Namratha
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/blog">Blog</NavLink>
            <NavLink href="/community">Community</NavLink>
            <NavLink href="/resume">Resume</NavLink>
            <NavLink href="/contact">Contact me</NavLink>
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="ml-2 p-2 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 focus:outline-none"
            >
              {theme === "dark" ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 2a.75.75 0 01.743.648A5.5 5.5 0 1019 10a.75.75 0 01-.648.743A7 7 0 1110 2z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 3a1 1 0 011 1v1a1 1 0 11-2 0V4a1 1 0 011-1zm0 11a4 4 0 100-8 4 4 0 000 8zm7-4a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM4 10a1 1 0 01-1 1H2a1 1 0 110-2h1a1 1 0 011 1zm11.657-5.657a1 1 0 010 1.414L14.414 7.0a1 1 0 11-1.414-1.414l1.243-1.243a1 1 0 011.414 0zM6.343 14.657a1 1 0 010 1.414L5.1 17.314A1 1 0 013.686 15.9l1.243-1.243a1 1 0 011.414 0zM14.657 14.657a1 1 0 011.414 0l1.243 1.243a1 1 0 01-1.414 1.414L14.657 16.07a1 1 0 010-1.414zM6.343 5.343a1 1 0 011.414 0L9 6.586A1 1 0 117.586 8L6.343 6.757a1 1 0 010-1.414z" />
                </svg>
              )}
            </button>
          </nav>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen((s) => !s)}
              aria-label="Toggle menu"
              className="p-2 rounded-md text-gray-800 dark:text-gray-100 bg-gray-100 dark:bg-gray-800"
            >
              {open ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden px-4 pb-4">
          <div className="bg-white dark:bg-gray-900 rounded-md shadow-md p-4 space-y-3">
            <MobileLink href="/">Home</MobileLink>
            <MobileLink href="/blog">Blog</MobileLink>
            <MobileLink href="/community">Community</MobileLink>
            <MobileLink href="/resume">Resume</MobileLink>
            <MobileLink href="/contact">Contact me</MobileLink>
            <div>
              <button
                onClick={() => {
                  toggleTheme();
                  setOpen(false);
                }}
                className="w-full text-left px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100"
              >
                Toggle theme
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-sm text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
      {children}
    </Link>
  );
}

function MobileLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="block px-3 py-2 rounded-md text-gray-800 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800">
      {children}
    </Link>
  );
}
