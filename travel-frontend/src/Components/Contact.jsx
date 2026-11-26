import React, { useState } from 'react';
import { FaEnvelope, FaInstagram, FaPinterest, FaYoutube, FaChartLine, FaUsers, FaLaptop, FaCompass, FaArrowRight, FaHandshake } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending...');
    setTimeout(() => {
      setStatus('Message sent successfully! ✈️');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    
    <div className="bg-[#FAF8F5] min-h-screen text-stone-800 font-sans pb-24 p-4 md:p-8">
      <div className="max-w-4xl mx-auto w-full rounded-[2.5rem] bg-[#F4EFEA] border-4 border-white shadow-[0_20px_50px_rgba(139,92,26,0.06)] overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-gradient-to-br from-[#FCFAF7] to-[#F3EFE9] border-b border-[#E6DDD3] py-16 px-6 md:px-12 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-xl mx-auto space-y-3">
            <span className="bg-[#EAE1D4] text-[#785936] font-mono font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-md border border-[#DCD0C0] inline-block">
              <FaCompass className="inline mr-1 text-[#D37943] animate-[spin_12s_linear_infinite]" /> Say Hello
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-black text-[#2B231A] tracking-tight leading-tight">
              Let's Connect
            </h1>
            <p className="text-[#615343] text-xs md:text-sm font-light leading-relaxed">
              Have a question about an itinerary? Want to collaborate on a global story, project campaign, or brand venture? Drop a line below.
            </p>
          </div>
        </div>
      </div>
  
        {/* Content Container Stack */}
        <div className="p-6 md:p-10 space-y-10">
          
          {/* SECTION 1: Full-Width Contact Form */}
          <div className="bg-gradient-to-br from-white to-[#FCFAF7] p-6 md:p-8 rounded-3xl border border-[#E6DDD3] shadow-sm">
            <h2 className="text-xl font-serif font-black text-[#2B231A] mb-6">Drop a Line</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] font-bold font-mono uppercase tracking-wider text-[#8C765C] mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-[#DCD0C0] rounded-xl focus:outline-none focus:border-[#D37943] text-[#2B231A]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold font-mono uppercase tracking-wider text-[#8C765C] mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-[#DCD0C0] rounded-xl focus:outline-none focus:border-[#D37943] text-[#2B231A]"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-[10px] font-bold font-mono uppercase tracking-wider text-[#8C765C] mb-2">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-white border border-[#DCD0C0] rounded-xl focus:outline-none focus:border-[#D37943] text-[#2B231A]"
                />
              </div>
              
              <div>
                <label className="block text-[10px] font-bold font-mono uppercase tracking-wider text-[#8C765C] mb-2">Message</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-white border border-[#DCD0C0] rounded-xl focus:outline-none focus:border-[#D37943] text-[#2B231A] resize-none"
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-gradient-to-r from-[#D37943] to-[#BC5E29] hover:from-[#BC5E29] hover:to-[#A34B1B] text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-xl transition-all duration-300 shadow-md transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Send Message</span>
                  <FaArrowRight className="text-xs" />
                </button>
                {status && <p className="text-sm font-bold font-mono text-[#D37943]">{status}</p>}
              </div>
            </form>
          </div>
        </div>

          {/* SECTION 2: Unified Full-Width Media Kit Section */}
          <div className="bg-gradient-to-br from-[#FCFAF7] to-[#F3EFE9] border border-[#E6DDD3] p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
            <div className="space-y-2">
              <span className="bg-[#EAE1D4] text-[#785936] border border-[#DCD0C0] text-[9px] font-bold font-mono uppercase tracking-widest px-2 py-1 rounded-md inline-flex items-center gap-1.5">
                <FaHandshake className="text-[#D37943]" /> Partnership Hub
              </span>
              <h2 className="text-2xl font-serif font-black text-[#2B231A]">Media Kit & Analytics</h2>
              <p className="text-[#615343] text-xs font-light leading-relaxed">
                We Engage in premium collaborative marketing alongside international Travel Brands, bespoke Eco-lodges, and Regional tourism boards. Drop a message to request our verification sheet.
              </p>
            </div>

            {/* Expanded Metrics Rows */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              <div className="p-4 bg-white rounded-2xl border border-[#E6DDD3]/70 flex items-center gap-4 shadow-3xs">
                <div className="p-2.5 bg-[#FAF8F5] rounded-xl text-[#D37943] text-sm">
                  <FaLaptop />
                </div>
                <div>
                  <div className="text-xl font-bold tracking-tight text-[#2B231A]">125K+</div>
                  <div className="text-[9px] text-[#8C765C] uppercase font-bold tracking-wider font-mono">Monthly Views</div>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-[#E6DDD3]/70 flex items-center gap-4 shadow-3xs">
                <div className="p-2.5 bg-[#FAF8F5] rounded-xl text-[#D37943] text-sm">
                  <FaUsers />
                </div>
                <div>
                  <div className="text-xl font-bold tracking-tight text-[#2B231A]">85K+</div>
                  <div className="text-[9px] text-[#8C765C] uppercase font-bold tracking-wider font-mono">Followers</div>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-[#E6DDD3]/70 flex items-center gap-4 shadow-3xs">
                <div className="p-2.5 bg-[#FAF8F5] rounded-xl text-[#D37943] text-sm">
                  <FaChartLine />
                </div>
                <div>
                  <div className="text-xl font-bold tracking-tight text-[#2B231A]">4.5%</div>
                  <div className="text-[9px] text-[#8C765C] uppercase font-bold tracking-wider font-mono">Engagement</div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: Direct Details & Social Links Bottom Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {/* Email Box */}
            <div className="bg-white p-5 rounded-2xl border border-[#E6DDD3] shadow-sm flex items-center gap-4">
              <div className="p-3 bg-[#F4EFEA] rounded-xl text-[#785936] border border-[#E6DDD3]/60"><FaEnvelope className="text-sm" /></div>
              <div>
                <div className="text-[9px] text-[#8C765C] uppercase font-bold tracking-wider font-mono">General Email</div>
                <a href="mailto:peak@pathway.com" className="text-sm font-semibold text-[#2B231A] hover:text-[#D37943] transition-colors hover:underline">peak@pathway.com</a>
              </div>
            </div>
          </div>

            {/* Social Channels Box */}
            <div className="bg-white p-5 rounded-2xl border border-[#E6DDD3] shadow-sm flex flex-col justify-center gap-3">
              <div className="grid grid-cols-3 gap-2">
                <a href="#instagram" className="flex items-center justify-center gap-1.5 py-2.5 bg-[#FCFAF7] hover:bg-[#F4EFEA] border border-[#E6DDD3]/60 rounded-xl group transition-all text-[10px] font-bold font-mono tracking-wider text-[#615343] uppercase">
                  <FaInstagram className="text-pink-600 transition-transform group-hover:scale-110" /> Instagram
                </a>
                <a href="#Pinterest" className="flex items-center justify-center gap-1.5 py-2.5 bg-[#FCFAF7] hover:bg-[#F4EFEA] border border-[#E6DDD3]/60 rounded-xl group transition-all text-[10px] font-bold font-mono tracking-wider text-[#615343] uppercase">
                  <FaPinterest className="text-red-600 transition-transform group-hover:scale-110" /> Pinterest
                </a>
                <a href="#Youtube" className="flex items-center justify-center gap-1.5 py-2.5 bg-[#FCFAF7] hover:bg-[#F4EFEA] border border-[#E6DDD3]/60 rounded-xl group transition-all text-[10px] font-bold font-mono tracking-wider text-[#615343] uppercase">
                  <FaYoutube className="text-red-600 transition-transform group-hover:scale-110" /> Youtube
                </a>
                
                </div>
              </div>
            </div>
 );
}