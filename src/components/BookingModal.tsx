import { useState } from 'react';
import { motion } from 'motion/react';
import { X, ChevronRight, ChevronLeft, MapPin, Car, Calendar, CheckCircle2, Shield } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { format } from 'date-fns';

const bookingSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone required"),
  email: z.string().email("Valid email required"),
  serviceType: z.enum(['in-shop', 'mobile']),
  address: z.string().optional(),
  vehicleType: z.enum(['sedan', 'suv', 'truck', 'luxury']),
  make: z.string().min(1, "Make is required"),
  model: z.string().min(1, "Model is required"),
  year: z.string().min(4, "Year is required"),
  tintLevel: z.string().optional(),
  services: z.array(z.string()).min(1, "Select at least one service"),
  date: z.string().min(1, "Select a date"),
  time: z.string().min(1, "Select a time"),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingModalProps {
  onClose: () => void;
}

export default function BookingModal({ onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      services: [],
      serviceType: 'in-shop',
      vehicleType: 'sedan'
    }
  });

  const selectedServices = watch('services');
  const serviceType = watch('serviceType');
  const vehicleType = watch('vehicleType');

  const calculateTotal = () => {
    let total = 0;
    if (selectedServices.includes('tint')) {
      const base = vehicleType === 'sedan' ? 199 : vehicleType === 'suv' ? 249 : 299;
      total += base;
    }
    if (selectedServices.includes('ceramic')) total += 599;
    if (selectedServices.includes('detail')) total += 149;
    if (serviceType === 'mobile') total += 50; // Mobile fee
    return total;
  };

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        ...data,
        total: calculateTotal(),
        status: 'pending',
        createdAt: serverTimestamp(),
      });
      setIsSuccess(true);
    } catch (error) {
      console.error("Booking failed:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  if (isSuccess) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose} />
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative glass w-full max-w-lg p-12 rounded-[40px] text-center"
        >
          <div className="w-20 h-20 bg-electric-blue/20 rounded-full flex items-center justify-center mx-auto mb-8 text-electric-blue">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-display font-bold mb-4">Booking Confirmed!</h2>
          <p className="text-zinc-400 mb-8">We've received your request. Our team will contact you shortly to confirm the details.</p>
          <button onClick={onClose} className="w-full py-4 bg-electric-blue rounded-2xl font-bold">Close</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 overflow-y-auto">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose} />
      
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="relative glass w-full max-w-4xl rounded-[40px] overflow-hidden flex flex-col md:flex-row"
      >
        {/* Sidebar Info */}
        <div className="w-full md:w-1/3 bg-zinc-900/50 p-10 border-r border-white/5">
          <button onClick={onClose} className="mb-12 text-zinc-500 hover:text-white transition-colors">
            <X size={24} />
          </button>
          
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= 1 ? 'bg-electric-blue text-white' : 'bg-zinc-800 text-zinc-500'}`}>1</div>
              <span className={step >= 1 ? 'text-white font-bold' : 'text-zinc-500'}>Service Info</span>
            </div>
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= 2 ? 'bg-electric-blue text-white' : 'bg-zinc-800 text-zinc-500'}`}>2</div>
              <span className={step >= 2 ? 'text-white font-bold' : 'text-zinc-500'}>Vehicle Details</span>
            </div>
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= 3 ? 'bg-electric-blue text-white' : 'bg-zinc-800 text-zinc-500'}`}>3</div>
              <span className={step >= 3 ? 'text-white font-bold' : 'text-zinc-500'}>Schedule</span>
            </div>
          </div>

          <div className="mt-20 pt-10 border-t border-white/5">
            <p className="text-xs uppercase tracking-widest text-zinc-500 mb-4">Estimated Total</p>
            <p className="text-4xl font-display font-bold text-electric-blue">${calculateTotal()}</p>
            {serviceType === 'mobile' && <p className="text-[10px] text-zinc-500 mt-2">+ $50 Mobile Convenience Fee</p>}
          </div>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex-1 p-10 md:p-16">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl font-display font-bold mb-8">Select Services</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <button 
                  type="button"
                  onClick={() => setValue('serviceType', 'in-shop')}
                  className={`p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 ${serviceType === 'in-shop' ? 'border-electric-blue bg-electric-blue/10' : 'border-white/5 bg-white/5'}`}
                >
                  <Shield size={24} />
                  <span className="font-bold">In-Shop</span>
                </button>
                <button 
                  type="button"
                  onClick={() => setValue('serviceType', 'mobile')}
                  className={`p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 ${serviceType === 'mobile' ? 'border-electric-blue bg-electric-blue/10' : 'border-white/5 bg-white/5'}`}
                >
                  <MapPin size={24} />
                  <span className="font-bold">Mobile</span>
                </button>
              </div>

              {serviceType === 'mobile' && (
                <div className="mb-8">
                  <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Service Address (Utah Only)</label>
                  <input {...register('address')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-electric-blue outline-none" placeholder="123 Main St, Salt Lake City, UT" />
                </div>
              )}

              <div className="space-y-4 mb-12">
                {['tint', 'ceramic', 'detail'].map(s => (
                  <label key={s} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                      <input 
                        type="checkbox" 
                        value={s} 
                        {...register('services')} 
                        className="w-5 h-5 rounded border-white/20 bg-zinc-900 text-electric-blue focus:ring-electric-blue"
                      />
                      <span className="capitalize font-medium">{s === 'tint' ? 'Window Tinting' : s === 'ceramic' ? 'Ceramic Coating' : 'Elite Detailing'}</span>
                    </div>
                    <span className="text-zinc-500 text-sm">{s === 'tint' ? '$199+' : s === 'ceramic' ? '$599+' : '$149+'}</span>
                  </label>
                ))}
                {errors.services && <p className="text-red-500 text-xs">{errors.services.message}</p>}
              </div>

              <button type="button" onClick={nextStep} className="w-full py-5 bg-white text-black rounded-2xl font-bold flex items-center justify-center gap-2">
                Next Step <ChevronRight size={20} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl font-display font-bold mb-8">Vehicle Details</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {['sedan', 'suv', 'truck', 'luxury'].map(t => (
                  <button 
                    key={t}
                    type="button"
                    onClick={() => setValue('vehicleType', t as any)}
                    className={`p-4 rounded-xl border transition-all text-sm font-bold capitalize ${vehicleType === t ? 'border-electric-blue bg-electric-blue/10' : 'border-white/5 bg-white/5'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Make</label>
                  <input {...register('make')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-electric-blue outline-none" placeholder="e.g. Tesla" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Model</label>
                  <input {...register('model')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-electric-blue outline-none" placeholder="e.g. Model 3" />
                </div>
              </div>

              <div className="mb-12">
                <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Year</label>
                <input {...register('year')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-electric-blue outline-none" placeholder="2024" />
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={prevStep} className="flex-1 py-5 glass rounded-2xl font-bold flex items-center justify-center gap-2">
                  <ChevronLeft size={20} /> Back
                </button>
                <button type="button" onClick={nextStep} className="flex-[2] py-5 bg-white text-black rounded-2xl font-bold flex items-center justify-center gap-2">
                  Next Step <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-3xl font-display font-bold mb-8">Schedule & Contact</h2>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Date</label>
                  <input type="date" {...register('date')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-electric-blue outline-none" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Time</label>
                  <select {...register('time')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-electric-blue outline-none">
                    <option value="08:00">08:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="16:00">04:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="space-y-6 mb-12">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Full Name</label>
                  <input {...register('name')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-electric-blue outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Phone</label>
                    <input {...register('phone')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-electric-blue outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2">Email</label>
                    <input {...register('email')} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-electric-blue outline-none" />
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={prevStep} className="flex-1 py-5 glass rounded-2xl font-bold flex items-center justify-center gap-2">
                  <ChevronLeft size={20} /> Back
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="flex-[2] py-5 bg-electric-blue text-white rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? 'Processing...' : 'Confirm Booking'}
                </button>
              </div>
            </motion.div>
          )}
        </form>
      </motion.div>
    </div>
  );
}
