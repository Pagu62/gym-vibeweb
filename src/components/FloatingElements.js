"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function FloatingElements() {
  const [showPopup, setShowPopup] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Show popup after 5 seconds but only once per session
    if (!sessionStorage.getItem("popupSeen")) {
      const timer = setTimeout(() => {
        setShowPopup(true);
        sessionStorage.setItem("popupSeen", "true");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  // Use the proper WhatsApp link without JS onClick redirecting randomly!
  return (
    <>
      <a
        href="https://wa.me/917600930864"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 md:bottom-6 right-6 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center text-3xl shadow-lg hover:scale-110 transition-transform"
      >
        <div className="absolute inset-0 rounded-full border-2 border-primary animate-pulse-ring"></div>
        <span className="relative z-10">💬</span>
      </a>

      {/* Mobile Sticky Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-cardbg border-t border-white/10 z-40 flex shadow-2xl safe-area-pb">
        <a href="tel:+917600930864" className="flex-1 py-3 text-center border-r border-white/10 font-bold block text-white hover:bg-white/5">
          📞 Call
        </a>
        <a
          href="https://wa.me/917600930864"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-3 text-center border-r border-white/10 font-bold text-green-500 block hover:bg-white/5"
        >
          💬 WhatsApp
        </a>
        <Link href="/plans" className="flex-1 py-3 text-center font-bold text-primary block hover:bg-white/5">
          🏋️ Join Now
        </Link>
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 px-4 backdrop-blur-sm">
          <div className="bg-cardbg border border-primary p-8 rounded-2xl max-w-sm w-full relative text-center shadow-[0_0_50px_rgba(250,239,19,0.2)]">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
            >
              ✕
            </button>
            <div className="text-4xl mb-4">🔥</div>
            <h3 className="font-heading text-2xl font-bold mb-2">LIMITED OFFER</h3>
            <p className="mb-6 text-gray-300">
              FREE TRIAL for First 10 Visitors This Week! Click to Claim.
            </p>
            <a
              href="https://wa.me/917600930864?text=Hi%20Everyday%20Fitness!%20I%20want%20to%20claim%20my%20FREE%20TRIAL!"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShowPopup(false)}
              className="block bg-primary text-black font-bold py-3 px-6 rounded-full hover:bg-yellow-300 transition-colors"
            >
              Claim on WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  );
}
