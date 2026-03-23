export const metadata = {
  title: "Gym Gallery | Everyday Fitness",
  description: "Take a look at the facilities, equipment, and training zones at Everyday Fitness.",
};

export default function Gallery() {
  const items = [
    { name: "Equipment Area", icon: "🏋🏻" },
    { name: "Cardio Zone", icon: "🏃🏻‍♀️" },
    { name: "Free Weights", icon: "💪" },
    { name: "Locker Room", icon: "🔐" },
    { name: "Reception", icon: "✨" },
    { name: "Training Floor", icon: "🧘‍♂️" }
  ];

  return (
    <div className="py-20 md:py-32 bg-transparent min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 uppercase">
            Gym <span className="text-primary">Gallery</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A sneak peek into our state-of-the-art facility designed for your optimal workout experience.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 mt-12">
          {items.map((item, idx) => (
            <div key={idx} className="group relative aspect-square bg-cardbg rounded-3xl overflow-hidden border border-white/5 hover:border-primary transition-all duration-500 cursor-pointer shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] group-hover:scale-110 transition-transform duration-700"></div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(250,239,19,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <span className="text-6xl md:text-8xl mb-6 transform group-hover:scale-110 group-hover:-translate-y-2 transition-transform duration-500">
                  {item.icon}
                </span>
                <span className="font-heading font-semibold text-xl md:text-2xl tracking-wide text-gray-300 group-hover:text-primary transition-colors">
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <p className="inline-block px-8 py-4 bg-white/5 rounded-full text-gray-300 border border-white/10 font-medium text-lg">
            📍 Visit us in Dungri to see the real facility!
          </p>
        </div>
      </div>
    </div>
  );
}
