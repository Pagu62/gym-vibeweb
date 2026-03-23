"use client";
import Link from "next/link";
import { Instagram, Twitter, Facebook, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-transparent border-t border-[#222] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <img src="/logo.png" alt="Everyday Fitness" className="w-[40px] h-[40px] object-contain rounded-full border-2 border-primary" />
              <span className="font-heading text-primary text-xl font-bold tracking-wider">
                EVERYDAY FITNESS
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              The best gym in Dungri, Valsad. We are dedicated to helping you achieve your fitness goals with premium equipment and elite trainers.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#111] border border-[#222] flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors hover:shadow-[0_0_15px_rgba(250,239,19,0.3)]">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#111] border border-[#222] flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors hover:shadow-[0_0_15px_rgba(250,239,19,0.3)]">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#111] border border-[#222] flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-colors hover:shadow-[0_0_15px_rgba(250,239,19,0.3)]">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/services" className="text-gray-400 hover:text-primary text-sm transition-colors">Services</Link></li>
              <li><Link href="/plans" className="text-gray-400 hover:text-primary text-sm transition-colors">Membership Plans</Link></li>
              <li><Link href="/trainers" className="text-gray-400 hover:text-primary text-sm transition-colors">Our Trainers</Link></li>
              <li><Link href="/gallery" className="text-gray-400 hover:text-primary text-sm transition-colors">Gallery</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold uppercase tracking-wider mb-6">Support</h4>
            <ul className="space-y-3">
              <li><Link href="/faq" className="text-gray-400 hover:text-primary text-sm transition-colors">FAQ</Link></li>
              <li><Link href="/terms" className="text-gray-400 hover:text-primary text-sm transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-gray-400 hover:text-primary text-sm transition-colors">Privacy Policy</Link></li>
              {/* Contact is added here as per user requesting it bottom-only */}
              <li><Link href="/contact" className="text-gray-400 hover:text-primary text-sm transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold uppercase tracking-wider mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-primary mr-3 shrink-0" />
                <span className="text-gray-400 text-sm">Station Road, Dungri, Valsad, Gujarat</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-primary mr-3 shrink-0" />
                <span className="text-gray-400 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-primary mr-3 shrink-0" />
                <span className="text-gray-400 text-sm">info@everydayfitness.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#222] pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-xs mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Everyday Fitness. All rights reserved.
          </p>
          <div className="text-gray-500 text-xs text-center md:text-right">
            Designed to help you <span className="text-primary font-bold">Vibe & Lift</span>
          </div>
        </div>
      </div>
    </footer>
  );
}