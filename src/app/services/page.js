import Link from "next/link";

export const metadata = {
  title: "Our Services | Everyday Fitness",
  description: "Explore our gym services including weight training, cardio, and personal training.",
};

export default function Services() {
  const services = [
    { icon: "🏋️", title: "Weight Training", desc: "Build strength and muscle with our professional free weights and state-of-the-art machines. Our resistance area is equipped with everything from dumbbells to squat racks." },
    { icon: "🏃", title: "Cardio Training", desc: "Burn fat and improve endurance with our advanced treadmills, ellipticals, and bikes. Enjoy the latest interactive cardio equipment to keep you motivated." },
    { icon: "👤", title: "Personal Training", desc: "1-on-1 expert guidance tailored to your body type for faster, safer, and guaranteed results. Let our certified pros design a custom workout split for you." },
    { icon: "🔥", title: "Fat Loss Programs", desc: "Structured workout routines combined with customized diet plans to help you shed weight effectively. Weekly tracking and adjustments included." }
  ];

  return (
    <div className="py-20 md:py-32 bg-transparent min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 uppercase">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We provide everything you need to reach your fitness goals in a supportive, high-energy environment.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {services.map((s, i) => (
            <div key={i} className="bg-[#111] rounded-3xl p-8 lg:p-12 border border-white/5 hover:border-primary/50 transition-all duration-300 shadow-xl group">
              <div className="text-6xl mb-8 transform group-hover:scale-110 transition-transform origin-left">{s.icon}</div>
              <h3 className="font-heading text-3xl font-bold text-white mb-4">{s.title}</h3>
              <p className="text-gray-400 text-lg leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center bg-cardbg border border-white/10 rounded-3xl p-10 shadow-2xl">
          <h3 className="font-heading text-3xl font-bold text-white mb-4">Ready to start your journey?</h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">Join Everyday Fitness today and get access to all our premium facilities and programs.</p>
          <Link href="/plans" className="bg-primary text-black font-bold px-10 py-4 rounded-full text-lg hover:bg-yellow-300 transition-transform hover:scale-105 shadow-[0_0_20px_rgba(250,239,19,0.3)] inline-block">
            View Membership Plans
          </Link>
        </div>
      </div>
    </div>
  );
}
