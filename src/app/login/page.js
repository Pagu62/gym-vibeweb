"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email && formData.password) {
      const storedUserStr = localStorage.getItem("user");
      if (storedUserStr) {
        const storedUser = JSON.parse(storedUserStr);
        if (storedUser.email === formData.email && storedUser.password === formData.password) {
           console.log("Mock API Call: Login successful");
           router.push(storedUser.activePlan ? "/dashboard" : "/plans");
           return;
        }
      }
      
      // Fallback for demo: just log them in if not found to simulate frontend auth simply
      localStorage.setItem("user", JSON.stringify({ name: formData.email.split('@')[0], email: formData.email, password: formData.password }));
      router.push("/plans");
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center pt-24 pb-12 px-4">
      <div className="w-full max-w-md bg-[#0d0d0d] p-8 rounded-2xl border border-[#222] shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        <h1 className="text-3xl font-heading font-bold text-primary mb-2 text-center uppercase tracking-wider">Welcome Back</h1>
        <p className="text-gray-400 text-center mb-8 text-sm">Pick up where you left off</p>
        
        {error && <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded mb-6 text-sm text-center">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-400 mb-2 text-sm font-medium">Email Address</label>
            <input 
              type="email" 
              required
              placeholder="john@example.com"
              className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-gray-400 mb-2 text-sm font-medium">Password</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <button type="submit" className="w-full bg-primary text-black font-bold py-3.5 rounded-lg hover:bg-yellow-300 transition-colors mt-8 shadow-[0_0_15px_rgba(250,239,19,0.2)] hover:shadow-[0_0_20px_rgba(250,239,19,0.4)]">
            Log In
          </button>
        </form>
        <p className="text-gray-400 mt-8 text-center text-sm">
          Don't have an account? <Link href="/signup" className="text-primary hover:text-yellow-300 font-bold ml-1 transition-colors">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
