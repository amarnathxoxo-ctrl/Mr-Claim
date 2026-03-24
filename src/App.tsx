import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, X, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, Users, Clock, Star, Menu, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navigate = (to: string) => {
    window.history.pushState({}, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center text-white font-bold text-xl">M</div>
          <span className="text-2xl font-display font-black tracking-tighter text-brand-blue">Mr Claim</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium">
          <button onClick={() => navigate('/')} className="hover:text-brand-blue transition-colors">Home</button>
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-brand-blue transition-colors">
              Services <ChevronDown size={16} />
            </button>
            <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-xl border border-slate-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all translate-y-2 group-hover:translate-y-0">
              <button onClick={() => navigate('/services/health')} className="w-full text-left block p-3 hover:bg-slate-50 rounded-lg">Health Insurance Claims</button>
              <button onClick={() => navigate('/services/motor')} className="w-full text-left block p-3 hover:bg-slate-50 rounded-lg">Motor Insurance Claims</button>
              <button onClick={() => navigate('/services/life')} className="w-full text-left block p-3 hover:bg-slate-50 rounded-lg">Life Insurance Claims</button>
              <button onClick={() => navigate('/services/corporate')} className="w-full text-left block p-3 hover:bg-slate-50 rounded-lg">Corporate Claims</button>
            </div>
          </div>
          <button onClick={() => navigate('/about')} className="hover:text-brand-blue transition-colors">About Us</button>
          <button onClick={() => navigate('/contact')} className="hover:text-brand-blue transition-colors">Contact</button>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="tel:+919876543210" className="flex items-center gap-2 text-brand-blue font-bold">
            <Phone size={18} /> +91 98765 43210
          </a>
          <button className="btn-primary py-2 px-5 text-sm">Free Consultation</button>
        </div>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <Menu />
        </button>
      </div>
      
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-4 font-medium">
              <button className="text-left" onClick={() => navigate('/')}>Home</button>
              <button className="text-left" onClick={() => navigate('/services/health')}>Health Claims</button>
              <button className="text-left" onClick={() => navigate('/services/motor')}>Motor Claims</button>
              <button className="text-left" onClick={() => navigate('/services/life')}>Life Claims</button>
              <button className="text-left" onClick={() => navigate('/about')}>About Us</button>
              <button className="text-left" onClick={() => navigate('/contact')}>Contact</button>
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                <a href="tel:+919876543210" className="btn-primary text-center">Call Now</a>
                <button className="btn-whatsapp justify-center">WhatsApp Us</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  const navigate = (to: string) => {
    window.history.pushState({}, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center text-white font-bold text-xl">M</div>
            <span className="text-2xl font-display font-black tracking-tighter">Mr Claim</span>
          </div>
          <p className="text-slate-400 mb-6">
            India's most trusted insurance claim assistance experts. We fight for your right to get paid.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-blue transition-colors cursor-pointer">
              <MessageCircle size={20} />
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-blue transition-colors cursor-pointer">
              <Phone size={20} />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-lg mb-6">Services</h4>
          <ul className="space-y-4 text-slate-400">
            <li><button onClick={() => navigate('/services/health')} className="hover:text-white">Health Insurance Claims</button></li>
            <li><button onClick={() => navigate('/services/motor')} className="hover:text-white">Motor Insurance Claims</button></li>
            <li><button onClick={() => navigate('/services/life')} className="hover:text-white">Life Insurance Claims</button></li>
            <li><button onClick={() => navigate('/services/corporate')} className="hover:text-white">Corporate Claims</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg mb-6">Company</h4>
          <ul className="space-y-4 text-slate-400">
            <li><button onClick={() => navigate('/about')} className="hover:text-white">About Us</button></li>
            <li><button onClick={() => navigate('/contact')} className="hover:text-white">Contact Us</button></li>
            <li><button className="hover:text-white">Privacy Policy</button></li>
            <li><button className="hover:text-white">Terms of Service</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg mb-6">Contact Info</h4>
          <ul className="space-y-4 text-slate-400">
            <li className="flex gap-3">
              <Phone size={20} className="text-brand-blue shrink-0" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex gap-3">
              <MessageCircle size={20} className="text-brand-green shrink-0" />
              <span>WhatsApp: +91 98765 43211</span>
            </li>
            <li className="flex gap-3">
              <ShieldCheck size={20} className="text-brand-blue shrink-0" />
              <span>123, Business Hub, Mumbai, India</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        © 2026 Mr Claim Assistance Pvt Ltd. All rights reserved.
      </div>
    </footer>
  );
};

const LeadForm = ({ title = "Get Your Free Claim Consultation" }) => {
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-2xl border border-slate-100 text-center">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={32} />
        </div>
        <h3 className="text-2xl font-bold mb-2">Request Received!</h3>
        <p className="text-slate-600">Our claim expert will call you within 15 minutes.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl border border-slate-100">
      <h3 className="text-2xl font-bold mb-6 text-brand-dark leading-tight">{title}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-1 text-slate-700">Full Name</label>
          <input type="text" required className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all" placeholder="Enter your name" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-slate-700">Phone Number</label>
          <input type="tel" required className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all" placeholder="Enter mobile number" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-slate-700">Insurance Type</label>
          <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all">
            <option>Health Insurance</option>
            <option>Motor Insurance</option>
            <option>Life Insurance</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1 text-slate-700">Brief Issue</label>
          <textarea className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-brand-blue outline-none transition-all h-24" placeholder="e.g. Claim rejected for pre-existing disease"></textarea>
        </div>
        <button type="submit" className="w-full btn-primary py-4 text-lg">Get Free Consultation</button>
        <p className="text-center text-xs text-slate-500 mt-4">
          By clicking, you agree to be contacted by our experts.
        </p>
      </form>
    </div>
  );
};

const ExitIntentPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !localStorage.getItem('exit-popup-shown')) {
        setShow(true);
        localStorage.setItem('exit-popup-shown', 'true');
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/60 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-8 max-w-md w-full relative overflow-hidden"
      >
        <button onClick={() => setShow(false)} className="absolute top-4 right-4 text-slate-400 hover:text-brand-dark">
          <X size={24} />
        </button>
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-100 text-brand-blue rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle size={40} />
          </div>
          <h2 className="text-3xl font-display font-bold mb-4">Wait! Don't Give Up On Your Claim.</h2>
          <p className="text-slate-600 mb-8 text-lg">
            90% of rejected claims can be recovered if handled by experts. Get a <span className="font-bold text-brand-blue">FREE review</span> of your case now.
          </p>
          <div className="space-y-3">
            <button onClick={() => setShow(false)} className="w-full btn-primary py-4">Yes, Review My Case</button>
            <button onClick={() => setShow(false)} className="w-full text-slate-400 font-medium py-2">No thanks, I'll lose my money</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const StickyCTA = () => (
  <>
    <div className="sticky-cta">
      <a href="https://wa.me/919876543211" target="_blank" className="btn-whatsapp w-14 h-14 !p-0 justify-center rounded-full shadow-2xl">
        <MessageCircle size={28} />
      </a>
      <a href="tel:+919876543210" className="btn-primary w-14 h-14 !p-0 justify-center rounded-full shadow-2xl">
        <Phone size={24} />
      </a>
    </div>
    <a href="tel:+919876543210" className="mobile-call-btn">
      <Phone size={20} /> Call Expert Now
    </a>
  </>
);

// --- Pages ---

const HomePage = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-10 pb-20 md:pt-20 md:pb-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-100 text-brand-blue px-4 py-2 rounded-full text-sm font-bold mb-6">
              <ShieldCheck size={16} /> India's #1 Claim Recovery Experts
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black leading-[1.1] mb-6 text-brand-dark">
              Insurance Claim Rejected? <span className="text-brand-blue">We Get You Paid.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              Don't let insurance companies keep your hard-earned money. Whether it's a rejected health claim or a delayed motor claim, our experts handle everything from filing to recovery.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="btn-primary text-xl px-8 py-5">Get Free Consultation</button>
              <button className="btn-whatsapp text-xl px-8 py-5">
                <MessageCircle size={24} /> WhatsApp Now
              </button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200">
              <div>
                <div className="text-3xl font-black text-brand-blue">₹50Cr+</div>
                <div className="text-sm text-slate-500 font-medium">Claims Recovered</div>
              </div>
              <div>
                <div className="text-3xl font-black text-brand-blue">15,000+</div>
                <div className="text-sm text-slate-500 font-medium">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-black text-brand-blue">98%</div>
                <div className="text-sm text-slate-500 font-medium">Success Rate</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <LeadForm />
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 animate-bounce">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <Star size={24} fill="currentColor" />
              </div>
              <div>
                <div className="font-bold">4.9/5 Rating</div>
                <div className="text-xs text-slate-500">on Google Reviews</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl mb-6">Is Your Insurance Company Making Life Difficult?</h2>
            <p className="text-xl text-slate-600">Insurance companies are pros at finding reasons NOT to pay. We know their tricks.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Claim Rejected", desc: "They used 'Pre-existing disease' or 'Policy exclusion' as an excuse to reject your valid claim.", icon: <AlertCircle className="text-red-500" /> },
              { title: "Unnecessary Delays", desc: "Your claim has been 'under process' for months with no clear answer or timeline.", icon: <Clock className="text-orange-500" /> },
              { title: "Partial Payment", desc: "They approved only 40% of the bill, leaving you to pay the rest out of pocket.", icon: <Users className="text-blue-500" /> }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-2xl mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-brand-blue text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">Relax. Mr Claim Takes Over The Fight.</h2>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed">
              You focus on recovery or your business. We handle the legal jargon, the endless follow-ups, and the complex documentation. We don't just 'assist'—we fight until the money is in your bank.
            </p>
            <ul className="space-y-4 mb-10">
              {['Expert Legal Team', 'Direct Access to IRDAI Ombudsman', 'Zero Upfront Fee for Consult', '24/7 Support'].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-lg font-medium">
                  <CheckCircle2 className="text-brand-green" /> {text}
                </li>
              ))}
            </ul>
            <button className="bg-white text-brand-blue px-10 py-4 rounded-xl font-bold text-xl hover:bg-blue-50 transition-all">Learn How We Do It</button>
          </div>
          <div className="md:w-1/2 relative">
            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20">
              <div className="text-5xl font-black mb-2">₹12.4 Lakhs</div>
              <div className="text-blue-200 mb-6 font-medium">Recovered for Mr. Sharma (Health Claim)</div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 1.5 }}
                  className="h-full bg-brand-green"
                />
              </div>
              <div className="mt-4 text-sm text-blue-100 italic">"I had lost all hope after 3 rejections. Mr Claim got it done in 45 days."</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl mb-4">3 Simple Steps to Your Money</h2>
            <p className="text-xl text-slate-600">We've made the process as easy as ordering food.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
            
            {[
              { step: "01", title: "Submit Case", desc: "Upload your rejection letter or claim details on our secure portal." },
              { step: "02", title: "Expert Review", desc: "Our legal and insurance experts analyze the case and find the loophole." },
              { step: "03", title: "Resolution", desc: "We represent you to the company and ombudsman until the claim is paid." }
            ].map((item, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-20 h-20 bg-brand-blue text-white rounded-full flex items-center justify-center text-3xl font-black mx-auto mb-8 shadow-xl">
                  {item.step}
                </div>
                <h3 className="text-2xl mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl mb-4">Real People. Real Results.</h2>
              <p className="text-xl text-slate-600">We've helped thousands of families recover from financial stress caused by insurance rejections.</p>
            </div>
            <button className="text-brand-blue font-bold flex items-center gap-2 text-lg hover:underline">
              View All Case Studies <ArrowRight size={20} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-10 rounded-3xl bg-slate-50 border border-slate-100">
              <div className="flex gap-1 text-brand-green mb-6">
                {[1,2,3,4,5].map(s => <Star key={s} size={20} fill="currentColor" />)}
              </div>
              <p className="text-2xl font-medium mb-8 leading-relaxed">
                "My father's heart surgery claim of ₹8 Lakhs was rejected citing 'Pre-existing disease'. We were devastated. Mr Claim took the case, proved the company wrong, and got the full amount in 3 months. Truly life-savers!"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-slate-300 rounded-full"></div>
                <div>
                  <div className="font-bold text-lg">Anjali Deshmukh</div>
                  <div className="text-slate-500">Pune, Maharashtra</div>
                </div>
              </div>
            </div>
            <div className="p-10 rounded-3xl bg-slate-50 border border-slate-100">
              <div className="flex gap-1 text-brand-green mb-6">
                {[1,2,3,4,5].map(s => <Star key={s} size={20} fill="currentColor" />)}
              </div>
              <p className="text-2xl font-medium mb-8 leading-relaxed">
                "My car accident claim was stuck for 6 months. The surveyor was asking for a bribe. I contacted Mr Claim, and they handled the company directly. No bribes, no stress. Claim settled in 20 days."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-slate-300 rounded-full"></div>
                <div>
                  <div className="font-bold text-lg">Rahul Verma</div>
                  <div className="text-slate-500">New Delhi</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl mb-4">Our Expertise</h2>
            <p className="text-xl text-slate-600">Specialized help for every type of insurance claim.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: "Health Insurance", desc: "Rejections, partial payments, and cashless issues.", link: "/services/health" },
              { title: "Motor Insurance", desc: "Accident claims, total loss, and theft recovery.", link: "/services/motor" },
              { title: "Life Insurance", desc: "Death claim rejections and maturity disputes.", link: "/services/life" },
              { title: "Corporate Claims", desc: "Fire, marine, and liability insurance for businesses.", link: "/services/corporate" }
            ].map((item, i) => (
              <button onClick={() => { window.history.pushState({}, '', item.link); window.dispatchEvent(new PopStateEvent('popstate')); }} key={i} className="group text-left p-8 bg-white rounded-2xl border border-slate-100 hover:border-brand-blue hover:shadow-2xl transition-all">
                <h3 className="text-xl mb-3 group-hover:text-brand-blue transition-colors">{item.title}</h3>
                <p className="text-slate-500 mb-6 text-sm">{item.desc}</p>
                <div className="text-brand-blue font-bold flex items-center gap-2 text-sm">
                  Learn More <ArrowRight size={16} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Strong CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-brand-dark rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
               <div className="absolute top-10 left-10 w-64 h-64 bg-brand-blue rounded-full blur-3xl"></div>
               <div className="absolute bottom-10 right-10 w-64 h-64 bg-brand-green rounded-full blur-3xl"></div>
            </div>
            
            <h2 className="text-4xl md:text-6xl mb-8 relative z-10">Stop Begging For Your Own Money.</h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto relative z-10">
              Every day you wait is another day the insurance company wins. Get a free expert opinion on your case today.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <button className="btn-primary text-xl px-12 py-5">Get Free Consultation</button>
              <button className="btn-whatsapp text-xl px-12 py-5">
                <MessageCircle size={24} /> WhatsApp Us Now
              </button>
            </div>
            <p className="mt-8 text-slate-400 font-medium">No recovery, no professional fee*</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl text-center mb-16">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: "What are your charges?", a: "Our initial consultation is 100% FREE. We only charge a professional fee once your claim is successfully recovered. No recovery, no fee." },
              { q: "My claim was rejected 6 months ago. Can you still help?", a: "Yes! We can reopen cases that are up to 2 years old, provided the grounds for rejection were unfair." },
              { q: "How long does the process take?", a: "Most cases are resolved within 45 to 90 days, depending on the complexity and the insurance company's response." },
              { q: "Do I need to visit your office?", a: "No. Our entire process is digital. You can submit documents online, and we handle everything remotely." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-slate-100">
                <h4 className="text-lg font-bold mb-3 flex items-start gap-3">
                  <span className="text-brand-blue">Q.</span> {item.q}
                </h4>
                <p className="text-slate-600 pl-8 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const HealthClaimPage = () => {
  return (
    <div className="pt-10">
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-display font-black leading-tight mb-6">
              Health Insurance <span className="text-red-600">Claim Rejected?</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10">
              Don't pay those hospital bills out of your savings. Whether they cited 'Pre-existing disease' or 'Non-disclosure', we can help you fight back and get your money.
            </p>
            <div className="space-y-6 mb-10">
              {[
                "Rejection due to Pre-existing Disease (PED)",
                "Claim denied for 'Non-disclosure' of medical history",
                "Partial payment of hospital bills",
                "Cashless facility denied at the last minute"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3 text-lg font-bold text-slate-700">
                  <AlertCircle className="text-red-500" size={24} /> {text}
                </div>
              ))}
            </div>
            <button className="btn-primary w-full md:w-auto px-12 py-5 text-xl">Start Your Recovery Now</button>
          </div>
          <LeadForm title="Get Your Health Claim Reviewed" />
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl mb-12 text-center">Case Study: ₹6.5 Lakhs Recovered</h2>
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h4 className="text-red-600 font-bold mb-2 uppercase tracking-wider text-sm">The Problem</h4>
                <p className="text-lg leading-relaxed">
                  Mr. Gupta underwent an emergency bypass surgery. The insurance company rejected the ₹6.5 Lakh claim, stating he had hypertension for 5 years which he didn't disclose.
                </p>
              </div>
              <div>
                <h4 className="text-brand-green font-bold mb-2 uppercase tracking-wider text-sm">The Result</h4>
                <p className="text-lg leading-relaxed">
                  Mr Claim experts proved that hypertension was not the direct cause of the emergency and was well-controlled. We took the case to the Ombudsman and won the full amount + 9% interest.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const LandingPageAds = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="py-6 border-b border-slate-100 text-center">
        <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center text-white font-bold">M</div>
          <span className="text-xl font-display font-black tracking-tighter text-brand-blue">Mr Claim</span>
        </div>
      </div>

      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="bg-red-100 text-red-700 px-4 py-1 rounded-full text-sm font-bold inline-block mb-6">
              URGENT: Don't let your claim expire
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black leading-tight mb-8">
              We Recover <span className="text-brand-blue">Rejected</span> Insurance Claims.
            </h1>
            <p className="text-2xl text-slate-600 mb-10 leading-relaxed">
              Did your insurance company say "No"? We say "Yes". Our experts have recovered over ₹50 Crores in rejected claims. 
            </p>
            <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-brand-blue mb-10">
              <p className="text-lg font-bold text-brand-dark italic">
                "I was told my claim was impossible to recover. Mr Claim got me ₹8.5 Lakhs in 40 days."
              </p>
              <p className="text-sm text-slate-500 mt-2">— Suresh K., Mumbai</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-slate-300"></div>)}
              </div>
              <div className="text-sm font-bold text-slate-600">Joined by 15,000+ happy clients</div>
            </div>
          </div>

          <div className="relative">
            <LeadForm title="Check If Your Claim Can Be Recovered" />
            <div className="mt-8 flex justify-center gap-8 text-slate-400">
              <ShieldCheck size={40} />
              <Users size={40} />
              <Star size={40} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-brand-dark text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl mb-8">Ready to get your money back?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <a href="tel:+919876543210" className="btn-primary py-5 px-12 text-xl">Call Expert Now</a>
             <button className="btn-whatsapp py-5 px-12 text-xl">WhatsApp Us</button>
          </div>
        </div>
      </section>
    </div>
  );
};

const AboutPage = () => (
  <div className="py-20">
    <div className="max-w-4xl mx-auto px-4">
      <h1 className="text-5xl md:text-7xl font-display font-black mb-12 text-center">Why We Exist.</h1>
      <div className="prose prose-xl text-slate-600 leading-relaxed space-y-8">
        <p>
          Mr Claim wasn't started in a boardroom. It was started in a hospital waiting room.
        </p>
        <p>
          Our founder saw a family crying—not because they lost a loved one, but because their life-saving surgery claim was rejected on a technicality. They were being forced to sell their home to pay the bills.
        </p>
        <p className="text-brand-dark font-bold text-2xl">
          That day, Mr Claim was born.
        </p>
        <p>
          We believe that insurance is a promise. And when a company breaks that promise, they shouldn't get away with it. We've built a team of the sharpest legal minds, former insurance surveyors, and claim experts who know the system inside out.
        </p>
        <p>
          We don't work for insurance companies. We work for YOU.
        </p>
      </div>
      
      <div className="mt-20 grid md:grid-cols-3 gap-8">
        <div className="text-center p-8 bg-slate-50 rounded-2xl">
          <div className="text-4xl font-black text-brand-blue mb-2">10+</div>
          <div className="text-slate-500">Years Experience</div>
        </div>
        <div className="text-center p-8 bg-slate-50 rounded-2xl">
          <div className="text-4xl font-black text-brand-blue mb-2">500+</div>
          <div className="text-slate-500">Legal Experts</div>
        </div>
        <div className="text-center p-8 bg-slate-50 rounded-2xl">
          <div className="text-4xl font-black text-brand-blue mb-2">100%</div>
          <div className="text-slate-500">Transparency</div>
        </div>
      </div>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="py-20">
    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-20">
      <div>
        <h1 className="text-5xl font-display font-black mb-8">Get In Touch.</h1>
        <p className="text-xl text-slate-600 mb-12">
          Have a question? Need urgent help with a claim? Our experts are standing by.
        </p>
        
        <div className="space-y-8">
          <div className="flex gap-6 items-start">
            <div className="w-14 h-14 bg-blue-100 text-brand-blue rounded-2xl flex items-center justify-center shrink-0">
              <Phone size={28} />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-1">Call Us</h4>
              <p className="text-slate-600 mb-2">Available Mon-Sat, 9am - 8pm</p>
              <a href="tel:+919876543210" className="text-2xl font-black text-brand-blue">+91 98765 43210</a>
            </div>
          </div>
          
          <div className="flex gap-6 items-start">
            <div className="w-14 h-14 bg-green-100 text-brand-green rounded-2xl flex items-center justify-center shrink-0">
              <MessageCircle size={28} />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-1">WhatsApp Us</h4>
              <p className="text-slate-600 mb-2">Get instant response on WhatsApp</p>
              <a href="https://wa.me/919876543211" className="text-2xl font-black text-brand-green">+91 98765 43211</a>
            </div>
          </div>
        </div>
      </div>
      
      <LeadForm title="Send Us a Message" />
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const renderPage = () => {
    switch(path) {
      case '/services/health': return <HealthClaimPage />;
      case '/landing/rejected-help': return <LandingPageAds />;
      case '/about': return <AboutPage />;
      case '/contact': return <ContactPage />;
      default: return <HomePage />;
    }
  };

  const isLanding = path.startsWith('/landing');

  return (
    <div className="min-h-screen flex flex-col">
      {!isLanding && <Navbar />}
      <main className="flex-grow">
        {renderPage()}
      </main>
      {!isLanding && <Footer />}
      <StickyCTA />
      <ExitIntentPopup />
    </div>
  );
}
