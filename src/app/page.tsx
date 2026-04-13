"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  ShieldCheck,
  Star,
  Clock,
  CheckCircle2,
  ToolCase,
  Wrench,
  Zap,
  MapPin,
  ChevronRight,
  Menu,
  X,
  ArrowRight
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 },
};

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="font-sans text-slate-900 bg-slate-50 min-h-screen selection:bg-primary-500 selection:text-white overflow-hidden">

      {/* SECTION 1: Navigation / Header */}
      <header className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="glass rounded-2xl flex justify-between items-center h-20 px-6 lg:px-10 shadow-lg border border-white/40">
            {/* Logo */}
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="bg-primary-600 text-white p-2.5 rounded-xl shadow-lg shadow-primary-600/20 group-hover:scale-110 transition-transform duration-300">
                <Wrench className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                ProFix<span className="text-primary-600">Local</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-10 font-medium">
              <a href="#services" className="text-slate-600 hover:text-primary-600 transition-colors relative group py-2">
                Services
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#process" className="text-slate-600 hover:text-primary-600 transition-colors relative group py-2">
                Process
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#reviews" className="text-slate-600 hover:text-primary-600 transition-colors relative group py-2">
                Reviews
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#faq" className="text-slate-600 hover:text-primary-600 transition-colors relative group py-2">
                FAQ
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </nav>

            {/* Call to Action & Mobile Toggle */}
            <div className="flex items-center gap-6">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-[10px] font-bold text-primary-600 uppercase tracking-widest leading-none mb-1 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-600 animate-pulse"></span>
                  24/7 Support
                </span>
                <a href="tel:5551234567" className="text-lg font-bold text-slate-900 hover:text-primary-600 transition-colors">
                  (555) 123-4567
                </a>
              </div>
              <a href="#quote" className="hidden md:inline-flex items-center justify-center bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white px-7 py-3 rounded-xl font-bold transition-all shadow-xl hover:-translate-y-0.5 active:translate-y-0">
                Get Estimate
              </a>
              <button
                className="lg:hidden p-2 text-slate-900"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mx-4 mt-2 px-6 pt-4 pb-8 space-y-4 glass rounded-3xl shadow-2xl border border-white/40"
          >
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="block font-semibold text-slate-700 py-3 border-b border-slate-100">Services</a>
            <a href="#process" onClick={() => setIsMenuOpen(false)} className="block font-semibold text-slate-700 py-3 border-b border-slate-100">Process</a>
            <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="block font-semibold text-slate-700 py-3 border-b border-slate-100">Reviews</a>
            <a href="#faq" onClick={() => setIsMenuOpen(false)} className="block font-semibold text-slate-700 py-3 border-b border-slate-100">FAQ</a>
            <a href="#quote" onClick={() => setIsMenuOpen(false)} className="block w-full text-center bg-primary-600 text-white px-6 py-4 rounded-2xl font-bold mt-6 shadow-lg shadow-primary-600/20">
              Request Free Estimate
            </a>
          </motion.div>
        )}
      </header>

      {/* SECTION 2: Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-40 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 -z-10 bg-surface-50">
          <div className="absolute top-0 right-0 -mr-24 -mt-24 w-[40rem] h-[40rem] rounded-full bg-primary-100/40 blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
          <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-[30rem] h-[30rem] rounded-full bg-indigo-100/30 blur-3xl animate-pulse" style={{ animationDuration: '10s' }}></div>

          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)] opacity-30"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Text Content */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-primary-100 text-primary-700 text-xs font-bold uppercase tracking-widest shadow-sm mb-8">
                <Star className="w-3.5 h-3.5 fill-accent-500 text-accent-500" />
                <span>#1 Trusted Service Provider 2026</span>
              </div>

              <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-slate-950 leading-[1.1] mb-8">
                Precision Service. <br />
                <span className="text-gradient">Peace of Mind.</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Expert local solutions tailored to your home or business. We deliver high-quality repairs and installations with a focus on reliability and care.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
                <a href="#quote" className="w-full sm:w-auto px-10 py-5 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-bold text-lg transition-all shadow-2xl shadow-primary-600/25 hover:shadow-primary-600/40 hover:-translate-y-1 flex items-center justify-center gap-3 group">
                  Free Quote Request
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </a>
                <a href="tel:5551234567" className="w-full sm:w-auto px-10 py-5 bg-white border-2 border-slate-100 hover:border-primary-100 hover:bg-primary-50/30 text-slate-900 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3">
                  <Phone className="w-5 h-5 text-primary-600" />
                  (555) 123-4567
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-x-10 gap-y-6">
                <div className="flex items-center gap-3 font-semibold text-slate-600">
                  <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 border border-green-100">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  Licensed & Insured
                </div>
                <div className="flex items-center gap-3 font-semibold text-slate-600">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                    <Clock className="w-5 h-5" />
                  </div>
                  24/7 Availability
                </div>
                <div className="flex items-center gap-3 font-semibold text-slate-600">
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  Top Rated Local
                </div>
              </div>
            </motion.div>

            {/* Right Media Display */}
            <motion.div
              className="relative hidden lg:block"
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              <div className="relative z-10 w-full aspect-[1.1] rounded-[2.5rem] overflow-hidden shadow-premium group">
                <img
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=90"
                  alt="Modern Home Repair"
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-[2s] ease-out"
                />

                {/* Floating Satisfaction Badge */}
                <div className="absolute top-8 right-8 glass p-5 rounded-3xl shadow-2xl border border-white/40 max-w-[180px] text-center animate-bounce-slow">
                  <div className="text-4xl font-black text-primary-600 mb-1">100%</div>
                  <div className="text-xs font-bold text-slate-800 uppercase tracking-tighter">Satisfaction <br /> Guaranteed</div>
                </div>

                {/* Status Indicator */}
                <div className="absolute bottom-8 left-8 right-8 z-20">
                  <div className="glass p-5 rounded-3xl shadow-2xl border border-white/50 flex items-center gap-5">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-2xl bg-primary-600/10 flex items-center justify-center text-primary-600 border border-primary-200">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></span>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 leading-tight">Elite Professionalism</h3>
                      <p className="text-sm text-slate-500 font-medium whitespace-nowrap">Service completed with care</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Glow */}
              <div className="absolute -top-10 -right-10 w-full h-full bg-primary-200/30 blur-[100px] -z-10 rounded-full animate-pulse"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Why Choose Us (Value Proposition) */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center max-w-3xl mx-auto mb-20" {...fadeIn}>
            <h2 className="text-primary-600 font-bold tracking-widest uppercase text-xs mb-4">Core Values</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-950 mb-6">Uncompromising Quality in Every Service</h3>
            <p className="text-lg text-slate-600 font-medium">We combine decades of experience with a modern approach to local services. Our commitment to excellence ensures your satisfaction, every time.</p>
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
          >
            {[
              { icon: <Clock className="w-7 h-7" />, title: "Rapid Response", desc: "Your time is valuable. We pride ourselves on punctuality and efficient service delivery.", color: "bg-blue-600" },
              { icon: <ShieldCheck className="w-7 h-7" />, title: "Elite Certification", desc: "Fully licensed, bonded, and insured. We follow the highest industry standards for safety.", color: "bg-indigo-600" },
              { icon: <Star className="w-7 h-7" />, title: "Premium Rating", desc: "Consistently rated 5 stars by local homeowners for our attention to detail and care.", color: "bg-orange-500" },
              { icon: <Zap className="w-7 h-7" />, title: "Transparent Pricing", desc: "No hidden fees, ever. Precise, upfront estimates before any work begins.", color: "bg-violet-600" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="group p-8 rounded-[2rem] bg-surface-50 border border-slate-100 hover:bg-white hover:shadow-premium hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`${feature.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-950 mb-4 group-hover:text-primary-600 transition-colors">{feature.title}</h4>
                <p className="text-slate-600 leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: Our Services */}
      <section id="services" className="py-24 bg-surface-50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary-100/20 blur-[120px] -z-10 rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-indigo-100/30 blur-[100px] -z-10 rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
            <motion.div className="max-w-2xl" {...fadeIn}>
              <h2 className="text-primary-600 font-bold tracking-widest uppercase text-xs mb-4">Our Expertise</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-slate-950 mb-0">Specialized Solutions for Every Challenge</h3>
            </motion.div>
            <motion.div {...fadeIn}>
              <a href="#quote" className="group flex items-center gap-3 font-bold text-primary-600 hover:text-primary-700 transition-all">
                Explore All Services
                <div className="w-10 h-10 rounded-full border border-primary-100 flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all">
                  <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" />
                </div>
              </a>
            </motion.div>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
          >
            {[
              { title: "Residential Master", icon: <ToolCase className="w-8 h-8" />, desc: "From minor leaks to major renovations, we handle your home with professional care." },
              { title: "Commercial Systems", icon: <Zap className="w-8 h-8" />, desc: "Reliable infrastructure support and emergency repairs for your business location." },
              { title: "Crisis Intervention", icon: <Phone className="w-8 h-8" />, desc: "Rapid-response unit dedicated to resolving critical failures at any hour." },
              { title: "Care Maintenance", icon: <Wrench className="w-8 h-8" />, desc: "Predictive maintenance plans to prevent costly failures before they happen." },
              { title: "Precision Install", icon: <ShieldCheck className="w-8 h-8" />, desc: "Expert placement and calibration of new systems and high-end appliances." },
              { title: "Strategy Session", icon: <MapPin className="w-8 h-8" />, desc: "On-site assessment and blueprinting for your next major property improvement." },
            ].map((service, i) => (
              <motion.div key={i} variants={fadeIn} className="group glass p-10 rounded-[2.5rem] border border-white/50 hover:bg-white hover:shadow-premium transition-all duration-500 relative cursor-pointer">
                <div className="mb-8 w-16 h-16 rounded-3xl bg-white flex items-center justify-center text-primary-600 border border-slate-100 shadow-sm group-hover:bg-primary-600 group-hover:text-white group-hover:scale-110 transition-all duration-500">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold text-slate-950 mb-4 group-hover:text-primary-600 transition-colors">{service.title}</h4>
                <p className="text-slate-600 font-medium leading-relaxed mb-0">{service.desc}</p>
                <div className="mt-8 pt-8 border-t border-slate-100/50 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-sm font-bold text-primary-600 uppercase tracking-widest">Learn More</span>
                  <ChevronRight className="w-5 h-5 text-primary-400" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 5: How It Works */}
      <section id="process" className="py-24 bg-slate-950 text-white relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-600 blur-[150px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600 blur-[130px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div className="text-center max-w-2xl mx-auto mb-20" {...fadeIn}>
            <h2 className="text-primary-400 font-bold tracking-widest uppercase text-xs mb-4">The Workflow</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Simplifying Your Experience</h3>
            <p className="text-slate-400 font-medium">We've refined our process down to three simple steps, ensuring transparency and efficiency from start to finish.</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12 relative pb-12">
            {/* Connecting Line */}
            <div className="hidden lg:block absolute top-[60px] left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>

            {[
              { step: "01", title: "Smart Assessment", desc: "A detailed analysis of your needs followed by a precise, all-inclusive quote." },
              { step: "02", title: "Expert Execution", desc: "Our certified professionals handle the work with surgical precision and care." },
              { step: "03", title: "Quality Guarantee", desc: "A final walkthrough to ensure everything meets our elite standards." },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="relative flex flex-col items-center text-center lg:items-start lg:text-left p-8 glass-dark rounded-[2.5rem] border border-slate-800 hover:border-slate-700 transition-all duration-500 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center text-xl font-bold text-white mb-8 shadow-xl shadow-primary-900 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  {item.step}
                </div>
                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                <p className="text-slate-400 leading-relaxed font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Testimonials */}
      <section id="reviews" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center mb-20 gap-10">
            <motion.div className="max-w-xl text-center lg:text-left" {...fadeIn}>
              <h2 className="text-primary-600 font-bold tracking-widest uppercase text-xs mb-4">Success Stories</h2>
              <h3 className="text-4xl md:text-5xl font-bold text-slate-950 mb-6">Trusted by the Community</h3>
              <p className="text-lg text-slate-600 font-medium">Don't just take our word for it—hear from the local homeowners and business owners we've helped.</p>
            </motion.div>
            <motion.div className="flex flex-col items-center glass p-8 rounded-3xl border border-slate-100 shadow-xl" {...fadeIn}>
              <div className="text-5xl font-black text-slate-950 mb-2">4.9/5</div>
              <div className="flex gap-1 text-orange-500 mb-2">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
              </div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Verified Reviews</div>
            </motion.div>
          </div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
          >
            {[
              { name: "Sarah Jenkins", role: "Homeowner", review: "The level of professionalism was astounding. They arrived early, fixed the issue within an hour, and left the area spotless. Best service in town!" },
              { name: "Michael T.", role: "Business Owner", review: "Having a reliable partner for our commercial maintenance has been a game-changer. They are proactive and always respond instantly to emergencies." },
              { name: "Amanda P.", role: "Local Resident", review: "Finally, a service company that actually cares about the customer experience. Upfront pricing and expert work—you can’t ask for more." },
            ].map((review, i) => (
              <motion.div key={i} variants={fadeIn} className="group p-10 rounded-[2.5rem] bg-surface-50 border border-slate-100 hover:bg-white hover:shadow-premium transition-all duration-500 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-orange-500 mb-8">
                    {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-slate-700 font-medium italic text-lg leading-relaxed mb-10">"{review.review}"</p>
                </div>
                <div className="flex items-center gap-5 pt-8 border-t border-slate-100/50">
                  <div className="w-14 h-14 bg-primary-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-100">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-950 leading-tight">{review.name}</h5>
                    <span className="text-sm text-slate-500 font-bold uppercase tracking-tighter">{review.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECTION 7: FAQ */}
      <section id="faq" className="py-24 bg-surface-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-20" {...fadeIn}>
            <h2 className="text-primary-600 font-bold tracking-widest uppercase text-xs mb-4">Common Questions</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-950 mb-6">Expert Answers for You</h3>
            <p className="text-lg text-slate-600 font-medium">Everything you need to know before we get started on your project.</p>
          </motion.div>

          <motion.div className="grid gap-6" variants={staggerContainer} initial="initial" whileInView="whileInView">
            {[
              { q: "Are your professionals fully certified?", a: "Yes, every member of our team undergoes rigorous vetting and carries full licensure and comprehensive insurance." },
              { q: "What is your emergency response time?", a: "For critical issues, we aim to have a technician on-site within 60-90 minutes of your call, 24/7." },
              { q: "How do you handle project estimates?", a: "We provide detailed, transparent digital estimates after our initial assessment. No work begins without your explicit approval." },
              { q: "Do you offer a service warranty?", a: "Absolutely. We provide a comprehensive warranty on both parts and labor for all residential and commercial projects." },
            ].map((faq, i) => (
              <motion.div key={i} variants={fadeIn} className="group glass p-8 rounded-3xl border border-white/60 hover:bg-white hover:shadow-xl transition-all duration-300">
                <h4 className="text-xl font-bold text-slate-950 mb-4 flex items-start gap-4">
                  <span className="w-8 h-8 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center shrink-0 group-hover:bg-primary-600 group-hover:text-white transition-colors">Q</span>
                  {faq.q}
                </h4>
                <p className="text-slate-600 pl-12 leading-relaxed font-medium">{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="mt-16 text-center" {...fadeIn}>
            <p className="text-slate-500 font-medium mb-4">Still have questions?</p>
            <a href="tel:5551234567" className="inline-flex items-center gap-2 text-primary-600 font-bold hover:underline underline-offset-4">
              Speak with an Expert <Phone className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8: Final CTA / Lead Generation Form */}
      <section id="quote" className="py-24 relative overflow-hidden bg-white">
        {/* Background elements */}
        <div className="absolute inset-0 bg-primary-950 -z-10">
          <div className="absolute top-0 right-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_70%_50%,rgba(99,102,241,0.4),transparent_50%)]"></div>
          <div className="absolute bottom-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_20%_80%,rgba(79,70,229,0.4),transparent_40%)]"></div>

          {/* Subtle Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#312e81_1px,transparent_1px),linear-gradient(to_bottom,#312e81_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div className="text-center lg:text-left" {...fadeIn}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-900 shadow-inner text-primary-300 text-xs font-bold uppercase tracking-widest mb-8">
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Immediate Response</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">Elite Service is Just <br /> <span className="text-primary-600">One Click Away.</span></h2>
              <p className="text-xl text-primary-900 mb-12 max-w-xl mx-auto lg:mx-0 font-medium italic">
                "Our mission is to provide world-class local services that empower residents and businesses alike. Let's solve your challenge today."
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 bg-slate-900 rounded-3xl border border-white/5">
                  <div className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center text-primary-400 mb-4">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="text-white font-bold text-lg mb-1">Direct Line</div>
                  <div className="text-primary-300 font-medium">(555) 123-4567</div>
                </div>
                <div className="p-6 bg-slate-900 rounded-3xl border border-white/5">
                  <div className="w-12 h-12 rounded-2xl bg-primary-600 flex items-center justify-center text-primary-400 mb-4">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div className="text-white font-bold text-lg mb-1">24/7 Availability</div>
                  <div className="text-primary-300 font-medium">Ready When You Are</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Form Shadow Glow */}
              <div className="absolute inset-0 bg-primary-500/20 blur-[100px] -z-10 rounded-full"></div>

              <div className="bg-white p-10 md:p-12 rounded-[3.5rem] shadow-premium relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary-50 rounded-bl-full -z-10"></div>

                <h3 className="text-3xl font-bold text-slate-950 mb-8 leading-tight">Secure Your <br /><span className="text-primary-600">Free Estimate</span></h3>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">First Name</label>
                      <input type="text" className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-surface-50 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all font-medium" placeholder="Jane" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Last Name</label>
                      <input type="text" className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-surface-50 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all font-medium" placeholder="Smith" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Email Address</label>
                    <input type="email" className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-surface-50 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all font-medium" placeholder="jane.smith@example.com" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest pl-1">Consultation Type</label>
                    <select className="w-full px-5 py-4 rounded-2xl border border-slate-100 bg-surface-50 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:border-primary-500 outline-none transition-all font-medium text-slate-600 appearance-none">
                      <option>Select a service...</option>
                      <option>Elite Residential Repair</option>
                      <option>Commercial Unit Service</option>
                      <option>Emergency Intervention</option>
                    </select>
                  </div>

                  <button type="submit" className="w-full py-5 bg-slate-950 hover:bg-primary-600 text-white rounded-2xl font-bold text-lg transition-all shadow-2xl hover:shadow-primary-600/30 hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3 group mt-6">
                    Send Request
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                  </button>

                  <div className="flex items-center justify-center gap-2 mt-8 opacity-60">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Your data is encrypted & secure</span>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 text-white mb-8">
                <div className="bg-primary-600 p-2 rounded-xl">
                  <Wrench className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold tracking-tight">
                  ProFix<span className="text-primary-500">Local</span>
                </span>
              </div>
              <p className="text-slate-500 font-medium leading-relaxed">
                Elevating the standard of local services through precision, reliability, and elite professionalism.
              </p>
            </div>

            <div>
              <h5 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Services</h5>
              <ul className="space-y-4 font-medium">
                <li><a href="#" className="hover:text-primary-400 transition-colors">Residential Repair</a></li>
                <li><a href="#" className="hover:text-primary-400 transition-colors">Commercial Service</a></li>
                <li><a href="#" className="hover:text-primary-400 transition-colors">Emergency Response</a></li>
                <li><a href="#" className="hover:text-primary-400 transition-colors">System Installation</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Company</h5>
              <ul className="space-y-4 font-medium">
                <li><a href="#process" className="hover:text-primary-400 transition-colors">Our Process</a></li>
                <li><a href="#reviews" className="hover:text-primary-400 transition-colors">Client Reviews</a></li>
                <li><a href="#faq" className="hover:text-primary-400 transition-colors">Common Questions</a></li>
                <li><a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Contact</h5>
              <ul className="space-y-4 font-medium">
                <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-primary-500" /> (555) 123-4567</li>
                <li className="flex items-center gap-3"><MapPin className="w-4 h-4 text-primary-500" /> Serving Your Local Area</li>
                <li className="flex items-center gap-3"><Star className="w-4 h-4 text-primary-500" /> Available 24/7</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-600">© 2026 ProFix Local Luxury Services.</p>
            <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
              <a href="#" className="text-slate-600 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-slate-600 hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="text-slate-600 hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
