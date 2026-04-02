import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from './lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { UserProfile } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import BookingModal from './components/BookingModal';
import AIChat from './components/AIChat';
import AdminDashboard from './components/AdminDashboard';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Car, MapPin, Star, Calendar, MessageSquare, ShoppingBag, Menu, X, ChevronRight, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const docRef = doc(db, 'users', firebaseUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          const newProfile: UserProfile = {
            id: firebaseUser.uid,
            name: firebaseUser.displayName || 'Client',
            email: firebaseUser.email || '',
            role: 'client'
          };
          await setDoc(docRef, newProfile);
          setProfile(newProfile);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-zinc-950">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-t-2 border-electric-blue rounded-full"
        />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-electric-blue/30">
        <div className="fixed inset-0 premium-gradient pointer-events-none" />
        
        <Navbar profile={profile} onOpenBooking={() => setIsBookingOpen(true)} />

        <main className="relative z-10">
          <Routes>
            <Route path="/" element={
              <>
                <Hero onOpenBooking={() => setIsBookingOpen(true)} />
                <Services onOpenBooking={() => setIsBookingOpen(true)} />
                <Gallery />
                <Process />
                <Testimonials />
                <UtahZones />
                <Footer />
              </>
            } />
            <Route path="/admin/*" element={
              profile?.role === 'admin' ? <AdminDashboard /> : <div className="p-20 text-center">Unauthorized Access</div>
            } />
            <Route path="/shop" element={<Shop />} />
          </Routes>
        </main>

        <AnimatePresence>
          {isBookingOpen && (
            <BookingModal onClose={() => setIsBookingOpen(false)} />
          )}
        </AnimatePresence>

        <AIChat />

        {/* Sticky Booking Button */}
        <motion.button
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsBookingOpen(true)}
          className="fixed bottom-8 right-8 z-40 bg-electric-blue text-white px-8 py-4 rounded-full font-bold shadow-2xl shadow-electric-blue/20 flex items-center gap-2 md:hidden"
        >
          <Calendar size={20} />
          Book Now
        </motion.button>
      </div>
    </Router>
  );
}

function Gallery() {
  const images = [
    "https://picsum.photos/seed/tint1/800/600",
    "https://picsum.photos/seed/tint2/800/600",
    "https://picsum.photos/seed/tint3/800/600",
    "https://picsum.photos/seed/tint4/800/600",
    "https://picsum.photos/seed/tint5/800/600",
    "https://picsum.photos/seed/tint6/800/600",
  ];

  return (
    <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">The Result of Precision</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">Witness the transformation of luxury vehicles under our care.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            className="aspect-[4/3] rounded-2xl overflow-hidden glass group cursor-pointer"
          >
            <img src={img} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-sm font-medium tracking-widest uppercase">Ceramic Pro Coating</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { title: "Consultation", desc: "We discuss your needs and recommend the best tint or detail package.", icon: MessageSquare },
    { title: "Preparation", desc: "Deep cleaning and surface prep to ensure flawless adhesion.", icon: Car },
    { title: "Precision Install", desc: "Expert application using the highest quality materials.", icon: ShieldCheck },
    { title: "Quality Check", desc: "Final inspection to ensure every detail meets our elite standards.", icon: Star },
  ];

  return (
    <section className="py-24 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="w-12 h-12 bg-electric-blue/10 rounded-xl flex items-center justify-center mb-6 text-electric-blue">
                <step.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{step.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-16 w-full h-[1px] bg-zinc-800" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Jordan Smith", role: "Tesla Model S Owner", text: "Best tint job in Utah. The ceramic heat rejection is a game changer for SLC summers." },
    { name: "Sarah Miller", role: "SUV Owner", text: "They came to my office and did a full detail and tint. Professional, fast, and high quality." },
    { name: "Michael Chen", role: "Luxury Car Collector", text: "I only trust Utah Elite with my collection. Their attention to detail is unmatched." },
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-display font-bold mb-4">Trusted by Utah's Elite</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((rev, i) => (
          <div key={i} className="glass p-8 rounded-3xl">
            <div className="flex gap-1 text-gold mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="italic text-zinc-300 mb-6">"{rev.text}"</p>
            <div>
              <p className="font-bold">{rev.name}</p>
              <p className="text-xs text-zinc-500 uppercase tracking-widest">{rev.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function UtahZones() {
  const zones = ["Salt Lake City", "Provo", "Ogden", "Park City", "Lehi", "Sandy", "Draper", "Orem"];
  
  return (
    <section className="py-24 px-6 bg-zinc-900/30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1">
          <h2 className="text-4xl font-display font-bold mb-6">Serving the Wasatch Front</h2>
          <p className="text-zinc-400 mb-8 leading-relaxed">
            We bring elite automotive care to your doorstep. Whether you're in the heart of SLC or the mountains of Park City, our mobile units are fully equipped for premium service.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {zones.map(zone => (
              <div key={zone} className="flex items-center gap-2 text-zinc-300">
                <MapPin size={16} className="text-electric-blue" />
                <span>{zone}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 w-full h-[400px] glass rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center text-zinc-500 italic">
            [Interactive Utah Service Map]
          </div>
        </div>
      </div>
    </section>
  );
}

function Shop() {
  const products = [
    { name: "Elite Glass Cleaner", price: 24, img: "https://picsum.photos/seed/cleaner/400/400" },
    { name: "Ceramic Maintenance Kit", price: 89, img: "https://picsum.photos/seed/kit/400/400" },
    { name: "UV Protection Spray", price: 35, img: "https://picsum.photos/seed/uv/400/400" },
  ];

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <h1 className="text-5xl font-display font-bold mb-12">Elite Shop</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((p, i) => (
          <div key={i} className="glass p-6 rounded-3xl group">
            <div className="aspect-square rounded-2xl overflow-hidden mb-6">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <h3 className="text-xl font-bold mb-2">{p.name}</h3>
            <p className="text-electric-blue font-bold mb-4">${p.price}</p>
            <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-colors flex items-center justify-center gap-2">
              <ShoppingBag size={18} />
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-2xl font-display font-bold mb-6 tracking-tighter">UTAH ELITE <span className="text-electric-blue">TINT & DETAIL</span></h2>
          <p className="text-zinc-500 max-w-sm mb-8">Utah's premier automotive care specialist. Mobile and in-shop services for the most discerning vehicle owners.</p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:text-electric-blue transition-colors"><Instagram size={20} /></a>
            <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:text-electric-blue transition-colors"><Facebook size={20} /></a>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-zinc-500 text-sm">
            <li className="flex items-center gap-2"><Phone size={14} /> (801) 555-0123</li>
            <li className="flex items-center gap-2"><Mail size={14} /> info@utahelitetint.com</li>
            <li className="flex items-center gap-2"><MapPin size={14} /> Salt Lake City, UT</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Hours</h4>
          <ul className="space-y-4 text-zinc-500 text-sm">
            <li>Mon - Fri: 8am - 6pm</li>
            <li>Sat: 9am - 4pm</li>
            <li>Sun: Closed</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-xs text-zinc-600">
        © 2026 Utah Elite Tint & Detail. All rights reserved.
      </div>
    </footer>
  );
}
