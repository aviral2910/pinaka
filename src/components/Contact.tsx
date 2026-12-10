"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await fetch("https://formsubmit.co/ajax/info@pinakaadvisory.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            _subject: `💬 New Contact Message: ${formData.firstName} ${formData.lastName} - Pinaka Advisory`,
            _template: "box",
            _captcha: "false",
            "👤 Name": `${formData.firstName} ${formData.lastName}`,
            "✉️ Email": formData.email,
            "📱 Phone Number": formData.phone,
            "📝 Message": formData.message
        })
      });
      
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ firstName: '', lastName: '', email: '', phone: '', message: '' });
      }, 5000);
    } catch (error) {
      console.error("Error submitting form", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-24 bg-[#FAFAF8] border-t border-[#0D3B36]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-[#0F1F1C] mb-6">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D3B36] via-[#14534C] to-[#C9A227]">Touch</span>
          </h2>
          <p className="text-xl text-slate-600">
            Have questions about business registration or funding? Our experts are here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-xs border border-[#0D3B36]/10 flex items-start gap-4 hover:border-[#C9A227]/50 transition-colors"
            >
              <div className="bg-[#0D3B36] p-4 rounded-xl text-[#E6C75A]">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#0F1F1C] mb-1">Call Us</h4>
                <p className="text-slate-700 font-medium">+91 8796670959</p>
                <p className="text-slate-500 text-sm mt-1">Mon-Sat, 9AM-6PM</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-xs border border-[#0D3B36]/10 flex items-start gap-4 hover:border-[#C9A227]/50 transition-colors"
            >
              <div className="bg-[#0D3B36] p-4 rounded-xl text-[#E6C75A]">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#0F1F1C] mb-1">Email Us</h4>
                <p className="text-slate-700 font-medium">info@pinakaadvisory.com</p>
                <p className="text-slate-500 text-sm mt-1">Online support</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-xs border border-[#0D3B36]/10 flex items-start gap-4 hover:border-[#C9A227]/50 transition-colors"
            >
              <div className="bg-[#0D3B36] p-4 rounded-xl text-[#E6C75A]">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#0F1F1C] mb-1">Visit Us</h4>
                <p className="text-slate-600 leading-relaxed">PLOT NO 3 khasra 1896 kanha nagar<br />KALLI PASCHIM LUCKNOW UP 226014, INDIA</p>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white rounded-3xl p-8 sm:p-12 shadow-md border border-[#0D3B36]/12"
          >
            <h3 className="text-3xl font-bold text-[#0F1F1C] mb-8">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">First Name <span className="text-[#B88F1E]">*</span></label>
                  <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required className="w-full px-5 py-4 bg-[#FAFAF8] text-[#0F1F1C] rounded-xl border border-[#0D3B36]/20 focus:ring-2 focus:ring-[#0D3B36] focus:border-transparent outline-none transition-all placeholder:text-slate-400" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Last Name <span className="text-[#B88F1E]">*</span></label>
                  <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required className="w-full px-5 py-4 bg-[#FAFAF8] text-[#0F1F1C] rounded-xl border border-[#0D3B36]/20 focus:ring-2 focus:ring-[#0D3B36] focus:border-transparent outline-none transition-all placeholder:text-slate-400" placeholder="Doe" />
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address <span className="text-[#B88F1E]">*</span></label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-5 py-4 bg-[#FAFAF8] text-[#0F1F1C] rounded-xl border border-[#0D3B36]/20 focus:ring-2 focus:ring-[#0D3B36] focus:border-transparent outline-none transition-all placeholder:text-slate-400" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number <span className="text-[#B88F1E]">*</span></label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-5 py-4 bg-[#FAFAF8] text-[#0F1F1C] rounded-xl border border-[#0D3B36]/20 focus:ring-2 focus:ring-[#0D3B36] focus:border-transparent outline-none transition-all placeholder:text-slate-400" placeholder="+91" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Your Message <span className="text-[#B88F1E]">*</span></label>
                <textarea rows={4} name="message" value={formData.message} onChange={handleChange} required className="w-full px-5 py-4 bg-[#FAFAF8] text-[#0F1F1C] rounded-xl border border-[#0D3B36]/20 focus:ring-2 focus:ring-[#0D3B36] focus:border-transparent outline-none transition-all resize-none placeholder:text-slate-400" placeholder="Tell us about your business needs..."></textarea>
              </div>

              <button type="submit" disabled={isSubmitting || isSuccess} className="inline-flex justify-center items-center gap-2 bg-gradient-to-r from-[#0D3B36] to-[#14534C] hover:from-[#14534C] hover:to-[#1B6B62] text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-[#0D3B36]/20 border border-[#C9A227]/30 w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer">
                {isSubmitting ? (
                  'Sending...'
                ) : isSuccess ? (
                  'Message Sent! ✓'
                ) : (
                  <>
                    Send Message
                    <Send className="h-5 w-5 text-[#E6C75A]" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
