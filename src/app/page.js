"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

// Custom Hook for Fade-In Animation
function FadeInSection({ children, delay = 0 }) {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (domRef.current) observer.observe(domRef.current);
    return () => {
      if (domRef.current) observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`fade-in-section ${isVisible ? "is-visible" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const services = [
    { icon: "🏋️", title: "Weight Training", desc: "Build strength with professional equipment and guidance." },
    { icon: "🏃", title: "Cardio Training", desc: "Burn fat with advanced cardio machines for better endurance." },
    { icon: "👤", title: "Personal Training", desc: "1-on-1 expert guidance for faster and guaranteed results." },
    { icon: "🔥", title: "Fat Loss Programs", desc: "Structured workout plans with customized diet combo." },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-start overflow-hidden -mt-24 pt-32 pb-24">
        <div className="absolute inset-0 bg-gradient-to-t from-darkbg/90 via-transparent to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-darkbg/80 via-darkbg/20 to-transparent z-10 pointer-events-none"></div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex justify-start items-center">
          <div className="w-full md:w-1/2 text-left mt-16 md:mt-24">
            <FadeInSection>
              <div className="inline-block px-4 py-1.5 rounded-full border border-primary text-primary font-bold text-xs sm:text-sm mb-6 bg-primary/10 backdrop-blur-sm shadow-[0_0_10px_rgba(250,239,19,0.2)] mr-auto">
                🔥 FREE TRIAL AVAILABLE – LIMITED SLOTS
              </div>
            </FadeInSection>

            <FadeInSection delay={100}>
              <h1 className="font-heading text-5xl sm:text-7xl lg:text-8xl font-bold uppercase leading-tight mb-4 tracking-tight drop-shadow-xl">
                Transform Your <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">
                  Body
                </span>{" "}
                At Everyday Fitness
              </h1>
            </FadeInSection>

            <FadeInSection delay={200}>
              <p className="text-lg md:text-xl text-white font-medium drop-shadow-lg mb-8 max-w-xl mr-auto">
                Join the Best Gym in Dungri with Expert Trainers & Proven Results.
              </p>
            </FadeInSection>

            <FadeInSection delay={300}>
              <div className="flex flex-col sm:flex-row gap-4 justify-start">
                <Link
                  href="/plans"
                  className="bg-primary text-black font-bold px-8 py-4 rounded-full text-lg hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(250,239,19,0.4)] text-center flex items-center justify-center"
                >
                  Explore Plans →
                </Link>
                <a
                  href="https://wa.me/917600930864"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-green-500 text-green-500 bg-green-500/10 font-bold px-8 py-4 rounded-full text-lg hover:bg-green-500 hover:text-black transition-all text-center flex items-center justify-center backdrop-blur-sm"
                >
                  WhatsApp Us 💬
                </a>
              </div>
            </FadeInSection>

            <FadeInSection delay={400}>
              <div className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/20 pt-6 max-w-3xl mr-auto pb-4">
                {[
                  { val: "500+", label: "Members" },
                  { val: "4.7 ⭐", label: "Rating" },
                  { val: "5+", label: "Expert Trainers" },
                  { val: "10+", label: "Years Experience" },
                ].map((s, i) => (
                  <div key={i}>
                    <h3 className="font-heading text-3xl font-bold text-primary">{s.val}</h3>
                    <p className="text-gray-400 text-sm font-medium">{s.label}</p>
                  </div>
                ))}
              </div>
            </FadeInSection>
          </div>


        </div>
      </section>

      {/* MARQUEE BANNER */}
      <div className="marquee-container relative z-30 shadow-xl border-y border-black">
        <div className="marquee-content text-2xl py-2">
          WEIGHT TRAINING • CARDIO • FAT LOSS • PERSONAL TRAINING • FREE TRIAL • GYM IN DUNGRI • BEST GYM IN VALSAD • WEIGHT TRAINING • CARDIO • FAT LOSS • PERSONAL TRAINING • FREE TRIAL • GYM IN DUNGRI • BEST GYM IN VALSAD • 
        </div>
      </div>

      {/* QUICK SERVICES PREVIEW */}
      <section className="py-20 md:py-32 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 uppercase">
                Premium <span className="text-primary">Experience</span>
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto"></div>
            </div>
          </FadeInSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <FadeInSection key={i} delay={i * 100}>
                <div className="bg-cardbg rounded-2xl p-8 border border-white/5 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 shadow-lg hover:shadow-[0_0_30px_rgba(250,239,19,0.1)] h-full group">
                  <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform">{s.icon}</div>
                  <h3 className="font-heading text-2xl font-bold text-white mb-3">{s.title}</h3>
                  <p className="text-gray-400">{s.desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-block border border-primary text-primary hover:bg-primary hover:text-black font-bold px-8 py-3 rounded-full transition-colors"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
