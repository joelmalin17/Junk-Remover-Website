/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Truck, 
  Star, 
  ShieldCheck, 
  Clock, 
  Phone, 
  CheckCircle2, 
  ArrowRight, 
  Trash2, 
  Home, 
  Building2, 
  Recycle,
  Menu,
  X,
  ChevronRight,
  Quote
} from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md py-3 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-600 p-2 rounded-lg">
            <Truck className="text-white size-6" />
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? "text-slate-900" : "text-white"}`}>
            EcoHaul
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {["Services", "Pricing", "Before & After", "Reviews"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/ & /g, "-")}`} 
              className={`text-sm font-medium hover:text-emerald-500 transition-colors ${isScrolled ? "text-slate-600" : "text-white/90"}`}
            >
              {item}
            </a>
          ))}
          <a 
            href="tel:1800JUNKFREE" 
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all ${isScrolled ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-white text-emerald-600 hover:bg-emerald-50"}`}
          >
            <Phone size={16} />
            (800) JUNK-FREE
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className={isScrolled ? "text-slate-900" : "text-white"} /> : <Menu className={isScrolled ? "text-slate-900" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-slate-100 p-6 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {["Services", "Pricing", "Before & After", "Reviews"].map((item) => (
                <a key={item} href="#" className="text-slate-900 font-medium py-2 border-b border-slate-50">{item}</a>
              ))}
              <button className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold mt-4">
                Get Free Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1605600611270-1b2d5075d3b3?auto=format&fit=crop&w=1920&q=80" 
          alt="Professional Junk Removal Team" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 backdrop-blur-sm border border-emerald-500/30 px-4 py-2 rounded-full text-emerald-400 text-sm font-bold mb-6">
            <Clock size={16} />
            Same Day Service Available
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
            Fast, Reliable <span className="text-emerald-400">Junk Removal</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-lg">
            We handle the heavy lifting so you don't have to. Professional, eco-friendly disposal for your home or business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold px-8 py-5 rounded-2xl text-lg transition-all flex items-center justify-center gap-2 group">
              Book Online Now
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-bold px-8 py-5 rounded-2xl text-lg transition-all">
              Get Free Quote
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TrustBar = () => {
  return (
    <div className="relative z-20 -mt-16 max-w-7xl mx-auto px-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Google Rating */}
        <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-slate-100 pb-8 md:pb-0">
          <div className="bg-emerald-50 p-3 rounded-2xl">
            <Star className="text-emerald-600 fill-emerald-600 size-8" />
          </div>
          <div>
            <div className="flex items-center gap-1 mb-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
              ))}
              <span className="ml-2 font-bold text-slate-900">4.9/5</span>
            </div>
            <p className="text-slate-500 text-sm font-medium">Based on 1,200+ Google Reviews</p>
          </div>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-4 border-b md:border-b-0 md:border-r border-slate-100 pb-8 md:pb-0">
          <div className="bg-emerald-50 p-3 rounded-2xl">
            <Trash2 className="text-emerald-600 size-8" />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium mb-1">Transparent Pricing</p>
            <p className="text-2xl font-bold text-slate-900">Starting from <span className="text-emerald-600">$99</span></p>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full">
            <ShieldCheck size={18} className="text-emerald-600" />
            <span className="text-sm font-bold text-slate-700">Licensed & Insured</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full">
            <CheckCircle2 size={18} className="text-emerald-600" />
            <span className="text-sm font-bold text-slate-700">Satisfaction Guaranteed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: "Residential Junk Removal",
      desc: "From old furniture and appliances to full garage cleanouts. We clear the clutter from your home.",
      icon: <Home className="size-8" />,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Commercial Services",
      desc: "Office cleanouts, construction debris, and regular business pickups. Efficient and professional.",
      icon: <Building2 className="size-8" />,
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Eco-Friendly Disposal",
      desc: "We prioritize recycling and donations. Over 70% of what we haul is diverted from landfills.",
      icon: <Recycle className="size-8" />,
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">What We Haul Away</h2>
          <p className="text-lg text-slate-600">No job is too big or too small. We provide full-service junk removal for every scenario.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100"
            >
              <div className="h-56 relative">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-white p-3 rounded-2xl shadow-lg text-emerald-600">
                  {service.icon}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">{service.desc}</p>
                <button className="text-emerald-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BeforeAfter = () => {
  return (
    <section id="before-after" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Real Results, Real Proof</h2>
            <p className="text-lg text-slate-600">See the transformation we bring to every property. We don't just haul junk; we restore space.</p>
          </div>
          <button className="bg-slate-900 text-white font-bold px-8 py-4 rounded-2xl hover:bg-slate-800 transition-all">
            View Gallery
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] group">
              <img src="https://images.unsplash.com/photo-1590103512987-39901a998b2c?auto=format&fit=crop&w=1000&q=80" alt="Before" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute top-6 left-6 bg-slate-900/80 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">Before</div>
            </div>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] group">
              <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80" alt="After" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute top-6 left-6 bg-emerald-500/80 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">After</div>
            </div>
            <p className="text-center text-slate-500 font-medium italic">Full Garage Cleanout - Completed in 3 Hours</p>
          </div>

          <div className="bg-slate-900 rounded-[40px] p-10 md:p-16 flex flex-col justify-center text-white">
            <Quote className="text-emerald-400 size-12 mb-8 opacity-50" />
            <p className="text-2xl md:text-3xl font-medium leading-relaxed mb-10 italic">
              "I was overwhelmed by the junk in my basement. EcoHaul came the same day, gave me a fair price, and had it all gone in two hours. The team was incredibly professional and even swept up afterwards!"
            </p>
            <div className="flex items-center gap-4">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80" alt="Sarah J." className="size-16 rounded-full border-2 border-emerald-500" referrerPolicy="no-referrer" />
              <div>
                <p className="font-bold text-xl">Sarah Jenkins</p>
                <p className="text-emerald-400 font-medium">Homeowner in Austin, TX</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-24 bg-emerald-600 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight tracking-tight">Ready to Reclaim Your Space?</h2>
            <p className="text-xl text-emerald-50 mb-12 leading-relaxed">
              Get an instant estimate or book your pickup online. Our friendly team is standing by to help you clear the clutter.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <Phone className="size-6" />
                </div>
                <div>
                  <p className="text-emerald-200 text-sm font-medium">Call Us Directly</p>
                  <p className="text-2xl font-bold">(800) JUNK-FREE</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <CheckCircle2 className="size-6" />
                </div>
                <div>
                  <p className="text-emerald-200 text-sm font-medium">Fast Response</p>
                  <p className="text-2xl font-bold">Same-Day Service</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">Get Your Free Quote</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                  <input type="tel" placeholder="(555) 000-0000" className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Service Type</label>
                <select className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 transition-all appearance-none">
                  <option>Residential Removal</option>
                  <option>Commercial Cleanout</option>
                  <option>Appliance Disposal</option>
                  <option>Furniture Removal</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Message (Optional)</label>
                <textarea placeholder="Tell us what you need removed..." rows={4} className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-emerald-500 transition-all resize-none"></textarea>
              </div>
              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-5 rounded-2xl text-lg transition-all shadow-lg shadow-emerald-200">
                Send Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <Truck className="text-white size-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">EcoHaul</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Professional junk removal services committed to eco-friendly disposal and exceptional customer care.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Residential Removal</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Commercial Cleanout</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Appliance Recycling</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Furniture Disposal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Our Process</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Eco-Commitment</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Careers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3"><Phone size={16} className="text-emerald-400" /> (800) JUNK-FREE</li>
              <li className="flex items-center gap-3"><Clock size={16} className="text-emerald-400" /> Mon - Sat: 7am - 7pm</li>
              <li className="flex items-center gap-3"><Recycle size={16} className="text-emerald-400" /> Serving Austin & Surrounding Areas</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© 2026 EcoHaul Junk Removal. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <BeforeAfter />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
