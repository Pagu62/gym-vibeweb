"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", phone: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="py-20 md:py-32 bg-transparent min-h-screen border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Location & Details */}
          <div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4 uppercase">
              Find <span className="text-primary">Us</span>
            </h1>
            <p className="text-gray-400 max-w-lg mb-8 text-lg">
              Have questions or ready to join? Reach out to us or visit the gym directly.
            </p>
            <div className="w-16 h-1 bg-primary mb-12"></div>
            
            <div className="space-y-10 mb-12">
              <div className="flex items-start">
                <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20 mr-6 text-3xl shrink-0">📍</div>
                <div>
                  <h4 className="font-heading text-2xl font-semibold mb-2 text-white">Address</h4>
                  <p className="text-gray-400 text-lg">1st Floor, Matruchhaya Apartment, <br/>Near Sarvajanik High School, <br/>Dungri, Gujarat – 396375</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20 mr-6 text-3xl shrink-0">📞</div>
                <div>
                  <h4 className="font-heading text-2xl font-semibold mb-2 text-white">Phone</h4>
                  <a href="tel:+917600930864" className="text-gray-400 text-lg hover:text-primary transition-colors">+91 76009 30864</a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20 mr-6 text-3xl shrink-0">🕐</div>
                <div>
                  <h4 className="font-heading text-2xl font-semibold mb-2 text-white">Hours</h4>
                  <p className="text-gray-400 text-lg">Mon–Sat: 5:30 AM – 10:30 PM<br/>Sunday: 7:00 AM – 12:00 PM</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+917600930864" className="flex-1 bg-white/5 border border-white/10 text-white font-bold py-4 px-6 rounded-xl text-center hover:bg-white/10 transition">
                📞 Call Now
              </a>
              <a href="https://maps.google.com/?q=Everyday+Fitness+Dungri+Valsad+Gujarat" target="_blank" rel="noopener noreferrer" className="flex-1 bg-white/5 border border-white/10 text-white font-bold py-4 px-6 rounded-xl text-center hover:bg-white/10 transition">
                🗺️ Get Directions
              </a>
            </div>
          </div>
          
          {/* Right: Contact Form */}
          <div className="bg-cardbg p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-2xl">
            <h2 className="font-heading text-3xl font-bold text-white mb-2 uppercase">Send an Inquiry</h2>
            <p className="text-gray-400 mb-8">We'll register your details and get back to you soon.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="John Doe" 
                  required 
                  className="w-full bg-darkbg border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="+91 00000 00000" 
                  required 
                  className="w-full bg-darkbg border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="I'm interested in personal training..." 
                  rows="4" 
                  required 
                  className="w-full bg-darkbg border border-white/10 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none text-lg"
                ></textarea>
              </div>
              
              {status === "success" && (
                <div className="p-4 bg-green-500/10 border border-green-500/50 rounded-xl text-green-500 font-medium text-center">
                  Thank you! Your inquiry has been saved successfully.
                </div>
              )}
              {status === "error" && (
                <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-500 font-medium text-center">
                  Something went wrong. Please try again or reach out on WhatsApp.
                </div>
              )}

              <button 
                type="submit" 
                disabled={status === "loading"}
                className="w-full bg-primary text-black font-bold uppercase tracking-wider py-5 rounded-xl hover:bg-yellow-300 transition-colors flex justify-center items-center text-lg disabled:opacity-70"
              >
                {status === "loading" ? "Submitting..." : "Submit Inquiry"}
              </button>
            </form>
          </div>
        </div>
        
        {/* Map Iframe */}
        <div className="mt-20 rounded-3xl overflow-hidden border border-white/10 h-[500px] w-full shadow-2xl">
          <iframe 
            src="https://maps.google.com/maps?q=Everyday+Fitness+Dungri+Valsad+Gujarat&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
