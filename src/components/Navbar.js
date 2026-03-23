"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Check local storage for user state
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user from local storage");
      }
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Plans", href: "/plans" },
    { name: "Trainers", href: "/trainers" },
    { name: "Gallery", href: "/gallery" },
  ];

  const getNavAction = () => {
    if (!user) return { text: "Join Now", href: "/signup" };
    if (!user.activePlan) return { text: "Buy Plan", href: "/plans" };
    return { text: "Dashboard", href: "/dashboard" };
  };
  
  const navAction = getNavAction();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("plan");
    setUser(null);
    setIsOpen(false);
    router.push("/");
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-transparent backdrop-blur-md py-3 shadow-lg" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3">
          {/* Logo Integration */}
          <img src="/logo.png" alt="Everyday Fitness Logo" className="w-[50px] h-[50px] object-contain rounded-full border-2 border-primary" />
          <span className="font-heading text-primary text-xl md:text-2xl font-bold tracking-wider">
            EVERYDAY FITNESS
          </span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <div className="flex space-x-6">
            {links.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                className={`transition-colors font-medium text-sm tracking-wide drop-shadow-md ${
                  pathname === l.href ? "text-primary" : "text-white hover:text-primary"
                }`}
              >
                {l.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            {user && (
              <button onClick={handleLogout} className="text-white drop-shadow-md hover:text-red-500 transition-colors p-2 rounded-full hover:bg-white/5" title="Logout">
                <LogOut className="w-5 h-5" />
              </button>
            )}
            <Link
              href={navAction.href}
              className="bg-primary text-black font-bold px-6 py-2 rounded-full hover:bg-yellow-300 transition-transform hover:scale-105 shadow-[0_0_15px_rgba(250,239,19,0.3)] whitespace-nowrap"
            >
              {navAction.text}
            </Link>
          </div>
        </div>

        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-cardbg absolute w-full border-b border-white/10 shadow-2xl top-full">
          <div className="px-4 py-4 flex flex-col space-y-3">
            {links.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                onClick={() => setIsOpen(false)}
                className={`font-medium text-lg border-b border-white/5 pb-2 ${
                  pathname === l.href ? "text-primary" : "text-gray-300 hover:text-primary"
                }`}
              >
                {l.name}
              </Link>
            ))}
            <Link
              href={navAction.href}
              onClick={() => setIsOpen(false)}
              className="bg-primary text-black text-center font-bold px-6 py-3 rounded-md hover:bg-yellow-300 mt-2"
            >
              {navAction.text}
            </Link>
            {user && (
              <button 
                onClick={handleLogout}
                className="text-red-500 font-bold px-6 py-3 rounded-md hover:bg-red-500/10 mt-2 text-center border border-red-500/20"
              >
                Log Out
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
