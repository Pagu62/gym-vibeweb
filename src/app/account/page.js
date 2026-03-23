"use client";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, ShieldCheck, Camera, Save, ArrowLeft } from "lucide-react";

export default function AccountSettings() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    profilePic: ""
  });
  const [saveStatus, setSaveStatus] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      router.push("/login");
      return;
    }
    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);
    setFormData({
      name: parsedUser.name || "",
      email: parsedUser.email || "",
      phone: parsedUser.phone || "",
      profilePic: parsedUser.profilePic || ""
    });
  }, [router]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, profilePic: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedUser = { ...user, ...formData };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
    setSaveStatus("Profile updated successfully!");
    setTimeout(() => setSaveStatus(""), 3000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center text-gray-400 hover:text-primary transition-colors mb-8">
           <ArrowLeft className="w-4 h-4 mr-2" />
           Back to Dashboard
        </Link>
        
        <div className="bg-[#0d0d0d] rounded-3xl p-8 md:p-10 border border-[#222] shadow-[0_0_40px_rgba(0,0,0,0.5)]">
           <div className="flex items-center mb-8 border-b border-[#222] pb-6">
              <ShieldCheck className="w-8 h-8 text-primary mr-4" />
              <div>
                 <h1 className="text-3xl font-heading font-bold text-white uppercase tracking-wider">Account Settings</h1>
                 <p className="text-gray-400 text-sm mt-1">Manage your personal information</p>
              </div>
           </div>

           {saveStatus && (
              <div className="bg-green-500/10 border border-green-500 text-green-500 px-4 py-3 rounded mb-6 text-sm flex items-center">
                 <ShieldCheck className="w-4 h-4 mr-2" /> {saveStatus}
              </div>
           )}

           <form onSubmit={handleSubmit} className="space-y-8">
              {/* Profile Picture Upload */}
              <div className="flex items-center space-x-6">
                 <div className="relative group cursor-pointer" onClick={() => fileInputRef.current.click()}>
                    <div className="w-24 h-24 rounded-full bg-[#111] overflow-hidden border border-[#333] group-hover:border-primary transition-colors flex items-center justify-center">
                       {formData.profilePic ? (
                          <img src={formData.profilePic} alt="Profile" className="w-full h-full object-cover" />
                       ) : (
                          <User className="w-10 h-10 text-gray-500" />
                       )}
                    </div>
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <Camera className="w-6 h-6 text-white" />
                    </div>
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                 </div>
                 <div>
                    <h3 className="text-white font-medium">Profile Picture</h3>
                    <p className="text-gray-500 text-xs mt-1">Click to upload a new avatar. Max size 2MB.</p>
                 </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-gray-400 mb-2 text-xs uppercase tracking-wider font-medium">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    />
                 </div>
                 <div>
                    <label className="block text-gray-400 mb-2 text-xs uppercase tracking-wider font-medium">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    />
                 </div>
                 <div className="md:col-span-2">
                    <label className="block text-gray-400 mb-2 text-xs uppercase tracking-wider font-medium">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-[#111] border border-[#333] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    />
                 </div>
              </div>

              <div className="pt-6 border-t border-[#222]">
                 <button type="submit" className="bg-primary text-black font-bold py-3 px-8 rounded-lg hover:bg-yellow-300 transition-all flex items-center shadow-[0_0_15px_rgba(250,239,19,0.2)] hover:shadow-[0_0_20px_rgba(250,239,19,0.4)]">
                    <Save className="w-5 h-5 mr-2" />
                    Save Changes
                 </button>
              </div>
           </form>
        </div>
      </div>
    </div>
  );
}
