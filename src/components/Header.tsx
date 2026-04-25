"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Explore", href: "/" },
    { name: "Hotels", href: "/search" },
    { name: "Flights", href: "/flights" },
    { name: "Deals", href: "/deals" },
    { name: "Support", href: "/support" },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-sm fixed top-0 w-full z-50 border-b border-slate-200 shadow-sm antialiased font-h1">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between px-6 h-20">
        <div className="flex items-center gap-10">
          <Link href="/" className="text-2xl font-black tracking-tight text-blue-600">
            T-Goda
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              let active = false;
              if (link.name === "Explore" && pathname === "/") active = true;
              if (
                link.name === "Hotels" &&
                (pathname === "/search" || pathname === "/hotel")
              )
                active = true;
              if (link.name === "Flights" && pathname === "/flights")
                active = true;
              if (link.name === "Deals" && pathname === "/deals") active = true;
              if (link.name === "Support" && pathname === "/support")
                active = true;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={
                    active
                      ? "text-blue-600 border-b-2 border-blue-600 pb-1 font-bold transition-all duration-200"
                      : "text-slate-600 font-medium hover:text-blue-500 transition-all duration-200"
                  }
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="hidden lg:block text-slate-600 font-medium px-4 py-2 hover:text-blue-600 transition-all active:scale-95">
            Sign In
          </button>
          <button className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label-md hover:opacity-90 transition-all active:scale-95 shadow-md">
            Create Account
          </button>
        </div>
      </div>
    </header>
  );
}
