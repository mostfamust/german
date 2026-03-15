import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  MapPin, 
  BookOpen, 
  Target, 
  MessageSquare, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X,
  GraduationCap,
  Calendar,
  Coffee,
  Languages
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Program', href: '#program' },
    { name: 'About', href: '#about' },
    { name: 'Method', href: '#method' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center glass rounded-full px-6 py-3 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-stone-900 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">D</span>
          </div>
          <span className="font-bold tracking-tight text-lg">Deutsch Cairo</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-stone-600 hover:text-stone-900 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="bg-stone-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-stone-800 transition-all"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-6 right-6 glass rounded-2xl p-6 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-stone-600"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                onClick={() => setIsOpen(false)}
                className="bg-stone-900 text-white px-5 py-3 rounded-xl text-center font-medium"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-bold uppercase tracking-widest mb-6">
            <MapPin size={14} /> Based in Cairo, Egypt
          </div>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.1] mb-6">
            Master German <br />
            <span className="italic text-stone-500">On Your Own Terms.</span>
          </h1>
          <p className="text-lg text-stone-600 mb-8 max-w-lg leading-relaxed">
            Personalized coaching for English speakers in Cairo. I don't just teach you German; I build you a structured, personalized roadmap to fluency.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="bg-stone-900 text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:gap-4 transition-all group">
              Start Your Program <ArrowRight size={20} className="transition-all" />
            </a>
            <a href="#program" className="px-8 py-4 rounded-full font-medium border border-stone-200 hover:bg-stone-50 transition-all">
              How it Works
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1527891751199-7225231a68dd?q=80&w=2070&auto=format&fit=crop" 
              alt="Learning German" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent" />
          </div>
          
          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-lg z-20 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Success Rate</p>
                <p className="font-bold">95% Fluency</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl shadow-lg z-20 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-stone-900 text-white rounded-full flex items-center justify-center">
                <Languages size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-400 uppercase tracking-wider">Community</p>
                <p className="font-bold">Cairo Expats</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "Personalized Roadmap",
      description: "A custom-built curriculum based on your goals, schedule, and learning style.",
      icon: <Target className="text-stone-900" size={24} />
    },
    {
      title: "Structured Independence",
      description: "Learn on your own with clear weekly milestones and high-quality resources.",
      icon: <BookOpen className="text-stone-900" size={24} />
    },
    {
      title: "Weekly Coaching",
      description: "1-on-1 check-ins to review progress, fix mistakes, and keep you motivated.",
      icon: <MessageSquare className="text-stone-900" size={24} />
    }
  ];

  return (
    <section id="method" className="section-padding bg-stone-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl mb-4">Why Personal Coaching?</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Traditional classes move too slow or too fast. Apps are too shallow. Coaching gives you the structure of a class with the speed of independent learning.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-stone-200"
            >
              <div className="w-12 h-12 bg-stone-50 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-stone-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Program = () => {
  const steps = [
    {
      title: "Diagnostic Assessment",
      description: "We evaluate your current level and identify your specific needs (Work, Travel, or Integration).",
      icon: <Globe size={24} />
    },
    {
      title: "The Custom Blueprint",
      description: "I design your 3-month roadmap with specific daily tasks and curated materials.",
      icon: <Calendar size={24} />
    },
    {
      title: "Guided Self-Study",
      description: "You follow the plan. I provide the tools, apps, and books that actually work.",
      icon: <Coffee size={24} />
    },
    {
      title: "Weekly Review Sessions",
      description: "We meet (online or in Cairo) to practice speaking and refine your plan.",
      icon: <GraduationCap size={24} />
    }
  ];

  return (
    <section id="program" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-4xl mb-6">The 4-Step <br /><span className="italic text-stone-500">Fluency Framework</span></h2>
            <p className="text-stone-600 mb-10 leading-relaxed">
              My program is designed for busy professionals and expats in Cairo who need results without spending 10 hours a week in a classroom.
            </p>
            <div className="space-y-8">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-stone-900 text-white rounded-full flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">{step.title}</h4>
                    <p className="text-stone-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-stone-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl font-display mb-6">Ready to start?</h3>
              <p className="text-stone-400 mb-8 leading-relaxed">
                I only take 5 new students per month to ensure the highest quality of personal coaching.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-400" size={20} />
                  <span>Personalized Study Plan</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-400" size={20} />
                  <span>Curated Resource List</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-400" size={20} />
                  <span>24/7 WhatsApp Support</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-400" size={20} />
                  <span>Weekly 1-on-1 Sessions</span>
                </li>
              </ul>
              <a href="#contact" className="block w-full text-center bg-white text-stone-900 py-4 rounded-full font-bold hover:bg-stone-100 transition-all">
                Apply for Coaching
              </a>
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-stone-800 rounded-full blur-3xl opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section-padding bg-stone-50">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" 
                alt="Instructor" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl shadow-lg max-w-xs">
              <p className="text-sm italic text-stone-600 mb-2">"I moved to Cairo 5 years ago and realized that expats need a better way to learn German than traditional schools."</p>
              <p className="font-bold text-sm">— Mostafa Akram</p>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="font-display text-4xl mb-6">Meet Your Coach</h2>
          <p className="text-lg text-stone-600 mb-6 leading-relaxed">
            I am a certified German instructor with a passion for language acquisition. Having lived in both Germany and Egypt, I understand the unique challenges English speakers face when learning German in a non-German environment.
          </p>
          <p className="text-stone-600 mb-8 leading-relaxed">
            My method focuses on **efficiency**. We don't waste time on grammar rules you'll never use. We focus on the core 20% of the language that gives you 80% of the results.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-3xl font-display mb-1">8+</p>
              <p className="text-sm text-stone-500 uppercase tracking-widest font-bold">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-display mb-1">200+</p>
              <p className="text-sm text-stone-500 uppercase tracking-widest font-bold">Students Coached</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    level: 'Beginner',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send an email
    alert("Thank you! I'll get back to you within 24 hours.");
  };

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl mb-4">Start Your Journey</h2>
          <p className="text-stone-600">Fill out the form below for a free 15-minute diagnostic call.</p>
        </div>
        <form onSubmit={handleSubmit} className="glass p-8 md:p-12 rounded-[2.5rem] shadow-xl space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-stone-500 uppercase tracking-wider">Name</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 transition-all"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-stone-500 uppercase tracking-wider">Email</label>
              <input 
                type="email" 
                required
                className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 transition-all"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-stone-500 uppercase tracking-wider">Current Level</label>
            <select 
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 transition-all bg-white"
              value={formData.level}
              onChange={(e) => setFormData({...formData, level: e.target.value})}
            >
              <option>Beginner (A1)</option>
              <option>Elementary (A2)</option>
              <option>Intermediate (B1/B2)</option>
              <option>Advanced (C1+)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-stone-500 uppercase tracking-wider">Your Goals</label>
            <textarea 
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 transition-all"
              placeholder="Why do you want to learn German?"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            ></textarea>
          </div>
          <button type="submit" className="w-full bg-stone-900 text-white py-4 rounded-xl font-bold hover:bg-stone-800 transition-all shadow-lg">
            Send Inquiry
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white text-stone-900 rounded-full flex items-center justify-center">
            <span className="font-bold text-sm">D</span>
          </div>
          <span className="font-bold tracking-tight text-lg">Deutsch Cairo</span>
        </div>
        <div className="flex gap-8 text-stone-400 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Instagram</a>
        </div>
        <p className="text-stone-500 text-sm">
          © {new Date().getFullYear()} Deutsch Cairo. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-stone-900 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Program />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
