export const metadata = {
  title: "Expert Trainers | Everyday Fitness",
  description: "Meet our certified professional gym trainers who will guide you to reach your fitness goals.",
};

export default function Trainers() {
  const trainers = [
    {
      name: "Rahul Patel",
      exp: "6 Years Exp",
      specialty: "Weight Training & Bodybuilding"
    },
    {
      name: "Priya Shah",
      exp: "4 Years Exp",
      specialty: "Cardio & Fat Loss"
    },
    {
      name: "Amit Desai",
      exp: "8 Years Exp",
      specialty: "Personal Training & Nutrition"
    }
  ];

  const getInitials = (name) => {
    let parts = name.split(' ');
    let initials = parts[0][0];
    if (parts.length > 1) initials += parts[1][0];
    return initials;
  }

  return (
    <div className="py-20 md:py-32 bg-transparent min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 uppercase">
            Meet Your <span className="text-primary">Trainers</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Our expert trainers are here to push you to your limits safely and effectively.
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {trainers.map((tr, idx) => (
            <div key={idx} className="bg-cardbg rounded-3xl border-t-8 border-t-primary border-x border-b border-white/5 p-10 text-center hover:-translate-y-3 transition-transform duration-300 shadow-xl">
              <div className="w-40 h-40 mx-auto rounded-full bg-primary/10 border-4 border-primary flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(250,239,19,0.2)]">
                <span className="font-heading text-6xl text-primary font-bold">{getInitials(tr.name)}</span>
              </div>
              <h3 className="font-heading text-3xl font-bold text-white mb-2">{tr.name}</h3>
              <p className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-bold mb-4 tracking-wide uppercase">
                {tr.exp}
              </p>
              <div className="w-16 h-0.5 bg-white/20 mx-auto mb-6"></div>
              <p className="text-gray-400 text-lg leading-relaxed">{tr.specialty} Specialist</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
