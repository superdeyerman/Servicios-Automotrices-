import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, User as UserIcon, LogIn } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { UserProfile } from '../types';

interface NavbarProps {
  profile: UserProfile | null;
  onOpenBooking: () => void;
}

export default function Navbar({ profile, onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const navLinks = [
    { name: 'Services', href: '/#services' },
    { name: 'Gallery', href: '/#gallery' },
    { name: 'Shop', href: '/shop' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-zinc-950/80 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-electric-blue rounded-lg flex items-center justify-center text-white font-black italic">U</div>
          UTAH ELITE
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex items-center gap-8">
            {navLinks.map(link => (
              <Link 
                key={link.name} 
                to={link.href} 
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors uppercase tracking-widest"
              >
                {link.name}
              </Link>
            ))}
            {profile?.role === 'admin' && (
              <Link to="/admin" className="text-sm font-medium text-electric-blue hover:text-white transition-colors uppercase tracking-widest">Admin</Link>
            )}
          </div>

          <div className="flex items-center gap-6">
            {profile ? (
              <button 
                onClick={() => signOut(auth)}
                className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                <UserIcon size={18} />
                {profile.name.split(' ')[0]}
              </button>
            ) : (
              <button 
                onClick={handleLogin}
                className="flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                <LogIn size={18} />
                Login
              </button>
            )}
            <button 
              onClick={onOpenBooking}
              className="bg-electric-blue hover:bg-electric-blue/80 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105"
            >
              Book Now
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-zinc-100" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-zinc-950 border-b border-white/5 p-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map(link => (
                <Link key={link.name} to={link.href} onClick={() => setIsOpen(false)} className="text-lg font-medium">{link.name}</Link>
              ))}
              <button 
                onClick={() => { onOpenBooking(); setIsOpen(false); }}
                className="w-full bg-electric-blue py-4 rounded-xl font-bold"
              >
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
