"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Signup() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.password) {
      localStorage.setItem("user", JSON.stringify(formData));
      console.log("Mock API Call: Signup successful");
      router.push("/plans");
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center pt-24 pb-12 px-4">
      <div className="w-full max-w-md bg-[#0d0d0d] p-8 rounded-2xl border border-[#222] shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        <h1 className="text-3xl font-heading font-bold text-primary mb-2 text-center uppercase tracking-wider">Join The Gym</h1>
        <p className="text-gray-400 text-center mb-8 text-sm">Start your fitness journey today</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-400 mb-2 text-sm font-medium">Full Name</label>
            <input 
              type="text" 
              required
              placeholder="John Doe"
              className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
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
            Create Account
          </button>
        </form>
        <p className="text-gray-400 mt-8 text-center text-sm">
          Already have an account? <Link href="/login" className="text-primary hover:text-yellow-300 font-bold ml-1 transition-colors">Log In</Link>
        </p>
      </div>
    </div>
  );
}
