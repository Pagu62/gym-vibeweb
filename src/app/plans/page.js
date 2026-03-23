"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";

export default function Plans() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        // Handle err
      }
    }
  }, []);

  const handleBuyNow = (plan) => {
    if (!user) {
      router.push("/login");
    } else {
      localStorage.setItem("plan", JSON.stringify(plan));
      router.push("/checkout");
    }
  };
  const plans = [
    {
      name: "Monthly",
      price: "999",
      duration: "month",
      features: ["Gym Access", "Trainer Support", "Locker Facility", "Basic Equipment"],
      badge: null,
      highlight: false
    },
    {
      name: "Quarterly",
      price: "2,499",
      duration: "3 months",
      features: ["All Monthly Features", "Diet Guidance", "Progress Tracking", "Customized Routine"],
      badge: "MOST POPULAR",
      highlight: true
    },
    {
      name: "Annual",
      price: "6,999",
      duration: "year",
      features: ["All Quarterly Features", "Priority Booking", "Body Composition Analysis", "2 Free Guest Passes/month"],
      badge: "BEST VALUE",
      highlight: false
    }
  ];

  return (
    <div className="py-20 md:py-32 bg-transparent min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 uppercase">
            Choose Your <span className="text-primary">Plan</span>
          </h1>
          <p className="text-xl text-gray-400">No hidden charges. No registration fees. Cancel anytime.</p>
          <div className="w-16 h-1 bg-primary mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto items-center mt-12">
          {plans.map((p, i) => (
            <div key={i} className={`relative bg-[#0d0d0d] rounded-2xl p-8 lg:p-10 flex flex-col h-full border ${p.highlight ? 'border-primary shadow-[#FBEF13_0_0_40px_-15px] lg:-translate-y-6 lg:scale-105 z-10' : 'border-[#222]'} transition-all duration-300`}>
              
              {p.highlight && (
                 <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-black px-6 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap">
                      {p.badge}
                    </span>
                 </div>
              )}
              {!p.highlight && p.badge && (
                 <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-white text-black px-6 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap">
                      {p.badge}
                    </span>
                 </div>
              )}

              <div className="text-center mb-10 mt-6">
                <h3 className="font-heading text-2xl font-bold text-white mb-4 tracking-wide">{p.name}</h3>
                <div className="flex justify-center items-center text-primary mb-2">
                  <span className="text-2xl font-bold mr-1 -mt-4">₹</span>
                  <span className="text-6xl font-heading font-bold">{p.price}</span>
                </div>
                <span className="text-gray-400 text-sm">/{p.duration}</span>
              </div>
              
              <ul className="space-y-6 mb-12 flex-1 lg:px-4">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center">
                    <Check strokeWidth={3} className="w-5 h-5 text-primary shrink-0 mr-4" />
                    <span className="text-gray-200 text-base">{f}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={() => handleBuyNow(p)}
                className={`block w-full text-center py-4 rounded-full font-bold transition-all text-[0.95rem] ${p.highlight ? 'bg-primary text-black hover:bg-yellow-300' : 'bg-[#222] text-white hover:bg-[#333]'}`}
              >
                Buy Now →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
