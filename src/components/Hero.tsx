import { motion } from 'motion/react';
import { ChevronRight, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-electric-blue/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-gold/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
            <Zap size={14} className="text-electric-blue" />
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">#1 Rated in Utah</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-8">
            ELITE CARE FOR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-600">ELITE VEHICLES.</span>
          </h1>
          
          <p className="text-xl text-zinc-400 max-w-lg mb-12 leading-relaxed">
            Premium window tinting, ceramic coating, and detailing services. 
            Mobile convenience or in-shop precision.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <button 
              onClick={onOpenBooking}
              className="group bg-electric-blue text-white px-10 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all hover:bg-electric-blue/80 hover:scale-105 shadow-2xl shadow-electric-blue/20"
            >
              Book Your Tint Now
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="#services"
              className="px-10 py-5 rounded-full glass font-bold text-lg flex items-center justify-center hover:bg-white/10 transition-all"
            >
              View Services
            </a>
          </div>

          <div className="mt-16 flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-3xl font-display font-bold">5,000+</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest">Vehicles Perfected</span>
            </div>
            <div className="w-[1px] h-12 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-3xl font-display font-bold">4.9/5</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest">Customer Rating</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden glass p-4">
            <img 
              src="https://picsum.photos/seed/luxurycar/1200/1600" 
              alt="Luxury Car Tint" 
              className="rounded-[32px] w-full h-[700px] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-12 left-12 right-12 glass p-8 rounded-3xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-electric-blue rounded-full flex items-center justify-center text-white">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Lifetime Warranty</h4>
                  <p className="text-xs text-zinc-400">On all premium tint packages</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -right-8 glass p-6 rounded-3xl z-20"
          >
            <div className="text-center">
              <p className="text-gold font-bold text-2xl">99%</p>
              <p className="text-[10px] uppercase tracking-widest text-zinc-500">Heat Rejection</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
