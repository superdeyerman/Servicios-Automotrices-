import { motion } from 'motion/react';
import { Shield, Droplets, Sparkles, ChevronRight } from 'lucide-react';

interface ServicesProps {
  onOpenBooking: () => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const services = [
    {
      id: 'tint',
      title: 'Window Tinting',
      desc: 'Carbon and Ceramic options for superior heat rejection and UV protection.',
      price: 'From $199',
      icon: Shield,
      features: ['99% UV Block', 'Heat Rejection', 'Lifetime Warranty', 'Legal Compliance']
    },
    {
      id: 'ceramic',
      title: 'Ceramic Coating',
      desc: 'Permanent paint protection with extreme hydrophobic properties and gloss.',
      price: 'From $599',
      icon: Droplets,
      features: ['9H Hardness', 'Self-Cleaning', 'Mirror Gloss', '5-Year Protection']
    },
    {
      id: 'detail',
      title: 'Elite Detailing',
      desc: 'Comprehensive interior and exterior restoration for a showroom finish.',
      price: 'From $149',
      icon: Sparkles,
      features: ['Paint Correction', 'Leather Care', 'Engine Bay', 'Odor Removal']
    }
  ];

  return (
    <section id="services" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-5xl font-display font-bold mb-6 tracking-tight">PREMIUM SERVICES <br />FOR THE DISCERNING.</h2>
          <p className="text-zinc-400 text-lg leading-relaxed">
            We don't just service vehicles; we elevate them. Our techniques are refined, our materials are elite, and our results are guaranteed.
          </p>
        </div>
        <div className="flex gap-4">
          <div className="px-6 py-3 glass rounded-full text-sm font-bold uppercase tracking-widest">In-Shop</div>
          <div className="px-6 py-3 glass rounded-full text-sm font-bold uppercase tracking-widest text-electric-blue border-electric-blue/30">Mobile Service</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="group glass p-10 rounded-[40px] flex flex-col h-full hover:border-white/20 transition-all duration-500"
          >
            <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
              <service.icon size={32} className="text-electric-blue" />
            </div>
            
            <h3 className="text-3xl font-display font-bold mb-4">{service.title}</h3>
            <p className="text-zinc-400 mb-8 flex-grow leading-relaxed">{service.desc}</p>
            
            <ul className="space-y-4 mb-10">
              {service.features.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-zinc-300">
                  <div className="w-1.5 h-1.5 bg-electric-blue rounded-full" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="pt-8 border-t border-white/5 flex items-center justify-between">
              <span className="text-2xl font-display font-bold">{service.price}</span>
              <button 
                onClick={onOpenBooking}
                className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-electric-blue group-hover:text-white transition-all duration-500"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
