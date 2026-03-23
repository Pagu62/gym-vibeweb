"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, LogOut, Zap, Calendar, TrendingUp, Clock, Activity, CreditCard, ShieldCheck } from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/login");
      return;
    }
    const parsedUser = JSON.parse(storedUser);
    if (!parsedUser.activePlan) {
      router.push("/plans");
      return;
    }
    setUser(parsedUser);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("plan");
    router.push("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Left Sidebar / Profile Card */}
        <div className="w-full lg:w-1/3 flex flex-col gap-6">
           
           <div className="bg-[#0d0d0d] rounded-3xl p-8 border border-[#222] shadow-[0_0_40px_rgba(0,0,0,0.8)] sticky top-32">
              <div className="flex justify-between items-start mb-8">
                 <div className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center border border-primary/40 shadow-[0_0_15px_rgba(250,239,19,0.2)]">
                    <User className="w-8 h-8" strokeWidth={1.5} />
                 </div>
                 <button 
                  onClick={handleLogout}
                  className="text-red-500 hover:text-red-400 bg-red-500/10 hover:bg-red-500/20 p-2 rounded-full transition-colors tooltip"
                  title="Logout"
                 >
                    <LogOut className="w-5 h-5" />
                 </button>
              </div>
              
              <h1 className="text-3xl font-heading font-bold text-white mb-1 tracking-wider uppercase">
                {user.name || "Member"}
              </h1>
              <p className="text-gray-400 text-sm mb-6 pb-6 border-b border-[#222]">{user.email}</p>
              
              <div className="space-y-4">
                 <Link href="/account" className="flex items-center text-gray-300 group hover:text-primary transition-colors cursor-pointer w-full">
                    <div className="w-10 h-10 rounded-xl bg-[#111] group-hover:bg-primary/20 flex items-center justify-center mr-4 transition-colors">
                       <ShieldCheck className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors" />
                    </div>
                    <span className="font-medium text-sm">Account Settings</span>
                 </Link>
                 <Link href="/billing" className="flex items-center text-gray-300 group hover:text-primary transition-colors cursor-pointer w-full">
                    <div className="w-10 h-10 rounded-xl bg-[#111] group-hover:bg-primary/20 flex items-center justify-center mr-4 transition-colors">
                       <CreditCard className="w-5 h-5 text-gray-500 group-hover:text-primary transition-colors" />
                    </div>
                    <span className="font-medium text-sm">Billing History</span>
                 </Link>
              </div>
           </div>
        </div>

        {/* Right Content Area */}
        <div className="w-full lg:w-2/3 flex flex-col gap-6">
           
           {/* Section Title */}
           <div className="flex justify-between items-end mb-2">
              <div>
                 <p className="text-primary font-bold tracking-widest uppercase text-sm mb-1">Overview</p>
                 <h2 className="text-4xl text-white font-heading uppercase">Membership</h2>
              </div>
              {!user.activePlan && (
                 <Link href="/plans" className="text-black bg-primary px-6 py-2 rounded-lg font-bold hover:bg-yellow-300 transition-colors shadow-[0_0_15px_rgba(250,239,19,0.3)]">
                    Explore Plans
                 </Link>
              )}
           </div>

           {user.activePlan ? (
             <div className="bg-[#0d0d0d] rounded-3xl p-8 border border-[#222] shadow-[0_0_30px_rgba(0,0,0,0.5)]">
               
               {/* Digital Membership Card */}
               <div className="relative w-full h-auto p-8 rounded-2xl overflow-hidden mb-8 shadow-2xl group cursor-pointer transition-transform hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#050505] to-[#111]"></div>
                  {/* Glass reflection */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 rotate-45 group-hover:translate-x-0 transition-transform duration-700"></div>
                  
                  <div className="relative z-10 flex justify-between items-start">
                     <div>
                        <p className="text-gray-400 text-xs tracking-widest uppercase mb-1 drop-shadow-md">Active Tier</p>
                        <h3 className="text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-600 uppercase tracking-widest drop-shadow-[0_2px_10px_rgba(250,239,19,0.3)]">
                          {user.activePlan.name}
                        </h3>
                     </div>
                     <Zap className="w-8 h-8 text-primary/80" />
                  </div>
                  
                  <div className="relative z-10 mt-12 flex justify-between items-end">
                     <div>
                        <p className="text-gray-500 text-[10px] tracking-widest uppercase mb-1">Card Holder</p>
                        <p className="text-white text-lg font-mono tracking-widest uppercase">{user.name}</p>
                     </div>
                     <div className="text-right">
                        <p className="text-gray-500 text-[10px] tracking-widest uppercase mb-1">Status</p>
                        <p className="text-green-400 font-bold uppercase tracking-wide">Valid</p>
                     </div>
                  </div>
               </div>

               {/* Purchase Details Grid */}
               <h4 className="text-white font-heading text-xl uppercase mb-6 flex items-center">
                  <Activity className="w-5 h-5 text-primary mr-3" />
                  Subscription Details
               </h4>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  
                  {user.activePlan.purchaseDate && (
                    <>
                      <div className="bg-[#111] p-5 rounded-2xl border border-[#222] flex items-center justify-between hover:border-primary/50 transition-colors">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center mr-4">
                            <Clock className="w-5 h-5 text-gray-400" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">Purchased On</p>
                            <p className="text-sm font-medium text-white">
                              {new Date(user.activePlan.purchaseDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })} at {new Date(user.activePlan.purchaseDate).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#111] p-5 rounded-2xl border border-[#222] flex items-center justify-between hover:border-primary/50 transition-colors">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-4 border border-primary/20">
                            <Calendar className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-primary uppercase tracking-wider font-bold mb-0.5">Expires On</p>
                            <p className="text-sm font-bold text-white">
                              {new Date(user.activePlan.expiryDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  
                  <div className="bg-[#111] p-5 rounded-2xl border border-[#222] flex items-center justify-between hover:border-primary/50 transition-colors">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center mr-4">
                        <TrendingUp className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">Amount Paid</p>
                        <p className="text-sm font-medium text-white">₹{user.activePlan.price}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#111] p-5 rounded-2xl border border-[#222] flex items-center justify-between hover:border-primary/50 transition-colors">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center mr-4">
                        <Zap className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">Billing Cycle</p>
                        <p className="text-sm font-medium text-white capitalize">1 {user.activePlan.duration}</p>
                      </div>
                    </div>
                  </div>
               </div>
               
               <div className="flex justify-end pt-6 border-t border-[#222]">
                  <button onClick={() => router.push("/plans")} className="text-white hover:text-black border border-[#333] hover:border-primary hover:bg-primary px-8 py-3 rounded-lg font-bold transition-all text-sm uppercase tracking-wider shadow-md">
                    Change / Upgrade Plan
                  </button>
               </div>
               
             </div>
           ) : (
             <div className="bg-[#0d0d0d] rounded-3xl p-12 border border-[#222] text-center shadow-[0_0_30px_rgba(0,0,0,0.5)] border-dashed border-opacity-50">
               <div className="w-24 h-24 bg-[#111] rounded-full flex items-center justify-center mx-auto mb-6">
                 <ShieldCheck className="w-10 h-10 text-gray-600" />
               </div>
               <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">Ready to Commit?</h3>
               <p className="text-gray-400 mb-8 max-w-sm mx-auto">You haven't activated a membership yet. Select a plan to start viewing your stats and get gym access.</p>
               <Link href="/plans" className="inline-block bg-primary text-black font-bold px-10 py-4 rounded-xl hover:bg-yellow-300 transition-all shadow-[0_0_20px_rgba(250,239,19,0.3)] hover:shadow-[0_0_30px_rgba(250,239,19,0.5)] hover:-translate-y-1 transform uppercase tracking-widest text-sm">
                 Pick a Plan
               </Link>
             </div>
           )}

           {/* Metrics Grid (Only interesting if they are active members) */}
           {user.activePlan && (
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#0d0d0d] rounded-3xl p-6 border border-[#222] text-center relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
                 <p className="text-gray-500 text-xs tracking-widest uppercase mb-2">Weekly Goal</p>
                 <div className="relative inline-flex items-center justify-center mb-2">
                    <svg className="w-24 h-24 transform -rotate-90">
                       <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-[#1a1a1a]" />
                       <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="250" strokeDashoffset="125" className="text-primary" />
                    </svg>
                    <span className="absolute text-2xl font-heading font-bold text-white">50%</span>
                 </div>
                 <p className="text-white font-bold tracking-wide">2 / 4 Sessions</p>
                 <p className="text-gray-500 text-xs mt-1">Keep it up!</p>
              </div>

              <div className="bg-[#0d0d0d] rounded-3xl p-6 border border-[#222] text-center relative overflow-hidden group">
                 <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors"></div>
                 <p className="text-gray-500 text-xs tracking-widest uppercase mb-2">Calories Burned</p>
                 <h4 className="text-5xl font-heading font-bold text-white my-4 drop-shadow-md">
                   1,240 <span className="text-lg text-primary">kcal</span>
                 </h4>
                 <div className="w-full bg-[#111] h-2 rounded-full mt-4">
                    <div className="bg-gradient-to-r from-blue-500 to-primary w-[75%] h-full rounded-full"></div>
                 </div>
                 <p className="text-gray-500 text-xs mt-3 text-left">This week's progress vs last week (+15%)</p>
              </div>
           </div>
           )}

        </div>
      </div>
    </div>
  );
}
