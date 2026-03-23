"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle } from "lucide-react";

export default function Checkout() {
  const router = useRouter();
  const [plan, setPlan] = useState(null);
  const [user, setUser] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(storedUser));
    
    const storedPlan = localStorage.getItem("plan");
    if (storedPlan) {
      setPlan(JSON.parse(storedPlan));
    } else {
      router.push("/plans");
    }
  }, [router]);

  const handleConfirm = () => {
    console.log("Mock API Call: Processing payment");
    
    // Process plan directly
    const purchaseDate = new Date();
    const updatedPlan = { ...plan, purchaseDate: purchaseDate.toISOString() };
    
    const expDate = new Date(purchaseDate);
    if (plan.duration === "month") expDate.setMonth(expDate.getMonth() + 1);
    else if (plan.duration === "3 months") expDate.setMonth(expDate.getMonth() + 3);
    else if (plan.duration === "year") expDate.setFullYear(expDate.getFullYear() + 1);
    updatedPlan.expiryDate = expDate.toISOString();
    
    const updatedUser = { ...user, activePlan: updatedPlan };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    localStorage.removeItem("plan");

    setShowSuccessModal(true);
    
    let currentCount = 3;
    const timer = setInterval(() => {
      currentCount -= 1;
      setCountdown(currentCount);
      if (currentCount <= 0) {
        clearInterval(timer);
        router.push("/dashboard");
      }
    }, 1000);
  };

  if (!plan || !user) return null;

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-20 px-4 relative">
      {/* Success Modal Overlay */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-[#0d0d0d] p-10 rounded-2xl border border-primary/30 shadow-[0_0_50px_rgba(250,239,19,0.15)] text-center text-white transform transition-all scale-100">
            <div className="flex justify-center mb-6">
              <CheckCircle className="w-20 h-20 text-primary" strokeWidth={1.5} />
            </div>
            <h1 className="text-4xl font-heading font-bold text-white mb-2 uppercase tracking-wider">Thank You!</h1>
            <p className="text-primary font-bold tracking-widest text-sm mb-4">PAYMENT SUCCESSFUL</p>
            <p className="text-gray-400 mb-8 max-w-xs mx-auto">Your membership has been activated and your account is ready.</p>
            
            <div className="bg-[#111] border border-[#222] rounded-lg py-4 px-6 mb-2">
              <p className="text-sm font-medium text-gray-300">Redirecting to Dashboard in</p>
              <span className="text-4xl font-heading font-bold text-primary block mt-2">{countdown}</span>
              <p className="text-xs text-gray-500 mt-2">seconds...</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className={`max-w-xl mx-auto bg-[#0d0d0d] p-8 rounded-2xl border border-[#222] transition-opacity ${showSuccessModal ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
        <h1 className="text-3xl font-heading font-bold text-white mb-2 uppercase">Checkout</h1>
        <p className="text-gray-400 mb-8 border-b border-[#333] pb-6">Review your membership details and confirm your purchase.</p>
        
        <div className="bg-gradient-to-r from-[#111] to-[#1a1a1a] p-6 rounded-xl border border-primary/20 mb-8 shadow-[0_0_20px_rgba(250,239,19,0.05)]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-heading font-bold text-primary tracking-wide">{plan.name} Plan</h3>
            <span className="text-2xl font-bold text-white">₹{plan.price}</span>
          </div>
          <p className="text-sm text-gray-400 mb-4">Duration: {plan.duration === "month" || plan.duration === "year" ? `1 ${plan.duration}` : plan.duration}</p>
          
          <div className="border-t border-[#333] pt-4 mt-4">
             <p className="text-sm text-gray-300 font-medium mb-2">Included Features:</p>
             <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {plan.features?.slice(0, 4).map((feature, i) => (
                  <li key={i} className="text-xs text-gray-400 flex items-center">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
             </ul>
          </div>
        </div>
        
        <div className="space-y-5 mb-10">
          <h4 className="font-bold text-white uppercase tracking-wider text-sm border-b border-[#333] pb-2">Payment Details (Simulation)</h4>
          <div>
             <label className="block text-gray-500 mb-2 text-xs uppercase tracking-wider">Card Number</label>
             <input type="text" placeholder="Card Number" defaultValue="4242 4242 4242 4242" className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none opacity-70 cursor-not-allowed" readOnly />
          </div>
          <div className="flex gap-4">
             <div className="flex-1">
                <label className="block text-gray-500 mb-2 text-xs uppercase tracking-wider">Expiry</label>
                <input type="text" defaultValue="12/28" className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none opacity-70 cursor-not-allowed" readOnly />
             </div>
             <div className="flex-1">
                <label className="block text-gray-500 mb-2 text-xs uppercase tracking-wider">CVC</label>
                <input type="text" defaultValue="123" className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none opacity-70 cursor-not-allowed" readOnly />
             </div>
          </div>
        </div>

        <button 
          onClick={handleConfirm}
          className="w-full bg-primary text-black font-bold py-4 rounded-lg hover:bg-yellow-300 transition-all text-lg shadow-[0_0_15px_rgba(250,239,19,0.3)] hover:shadow-[0_0_25px_rgba(250,239,19,0.5)] transform hover:-translate-y-1"
        >
          Confirm Purchase
        </button>
      </div>
    </div>
  );
}
