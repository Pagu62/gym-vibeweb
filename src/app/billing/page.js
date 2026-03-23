"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CreditCard, Download, ArrowLeft, CheckCircle } from "lucide-react";

export default function BillingHistory() {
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

  if (!user || !user.activePlan) return null;

  // Mock past invoices based on current plan
  const generateMockInvoices = () => {
    const invoices = [];
    if (user.activePlan.purchaseDate) {
      invoices.push({
        id: "INV-2026-" + Math.floor(Math.random() * 90000 + 10000),
        date: new Date(user.activePlan.purchaseDate).toLocaleDateString(),
        amount: "₹" + user.activePlan.price,
        status: "Paid",
        planInfo: user.activePlan.name + " Plan"
      });
    }
    return invoices;
  };

  const invoices = generateMockInvoices();

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center text-gray-400 hover:text-primary transition-colors mb-8">
           <ArrowLeft className="w-4 h-4 mr-2" />
           Back to Dashboard
        </Link>
        
        <div className="bg-[#0d0d0d] rounded-3xl p-8 md:p-10 border border-[#222] shadow-[0_0_40px_rgba(0,0,0,0.5)]">
           <div className="flex items-center mb-10 border-b border-[#222] pb-6">
              <CreditCard className="w-8 h-8 text-primary mr-4" />
              <div>
                 <h1 className="text-3xl font-heading font-bold text-white uppercase tracking-wider">Billing History</h1>
                 <p className="text-gray-400 text-sm mt-1">View your current subscription and past invoices</p>
              </div>
           </div>

           {/* Current Subscription Card */}
           <div className="bg-gradient-to-r from-[#111] to-[#1a1a1a] p-8 rounded-xl border border-primary/20 shadow-[0_0_20px_rgba(250,239,19,0.05)] mb-10">
              <div className="flex justify-between items-start mb-6 border-b border-[#333] pb-6">
                 <div>
                   <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Current Plan</p>
                   <h3 className="text-2xl font-bold text-white">{user.activePlan.name} Membership</h3>
                 </div>
                 <div className="text-right">
                   <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Amount</p>
                   <p className="text-2xl font-bold text-primary">₹{user.activePlan.price} <span className="text-sm text-gray-500">/ {user.activePlan.duration}</span></p>
                 </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Status</p>
                    <div className="flex items-center text-green-400 font-bold text-sm">
                       <CheckCircle className="w-4 h-4 mr-1.5" />
                       ACTIVE
                    </div>
                 </div>
                 {user.activePlan.purchaseDate && (
                 <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Last Billed</p>
                    <p className="text-sm text-gray-300">
                      {new Date(user.activePlan.purchaseDate).toLocaleDateString()}
                    </p>
                 </div>
                 )}
                 {user.activePlan.expiryDate && (
                 <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Next Billing Date</p>
                    <p className="text-sm text-gray-300 font-bold">
                      {new Date(user.activePlan.expiryDate).toLocaleDateString()}
                    </p>
                 </div>
                 )}
              </div>
           </div>

           {/* Invoices List */}
           <h3 className="text-white font-heading text-xl uppercase mb-6">Payment History</h3>
           
           <div className="bg-[#111] rounded-xl border border-[#222] overflow-hidden">
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-[#1a1a1a] border-b border-[#333]">
                       <tr>
                          <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                          <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Description</th>
                          <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                          <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Invoice</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-[#222]">
                       {invoices.length > 0 ? invoices.map((invoice, i) => (
                         <tr key={i} className="hover:bg-white/5 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{invoice.date}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-medium">{invoice.planInfo}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{invoice.amount}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                               <span className="bg-green-500/10 text-green-400 border border-green-500/20 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider">
                                 {invoice.status}
                               </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                               <button className="text-primary hover:text-yellow-300 transition-colors inline-flex items-center">
                                  <Download className="w-4 h-4 mr-1" /> PDF
                               </button>
                            </td>
                         </tr>
                       )) : (
                         <tr>
                            <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                               No payment history found.
                            </td>
                         </tr>
                       )}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
