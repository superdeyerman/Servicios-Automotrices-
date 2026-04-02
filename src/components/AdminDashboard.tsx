import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Booking } from '../types';
import { Calendar, Users, DollarSign, TrendingUp, CheckCircle, Clock, XCircle, Trash2, MapPin } from 'lucide-react';
import { format } from 'date-fns';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
      setBookings(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const updateStatus = async (id: string, status: string) => {
    await updateDoc(doc(db, 'bookings', id), { status });
  };

  const deleteBooking = async (id: string) => {
    if (confirm("Are you sure you want to delete this booking?")) {
      await deleteDoc(doc(db, 'bookings', id));
    }
  };

  const stats = {
    totalRevenue: bookings.reduce((acc, b) => acc + (b.status === 'completed' ? b.total : 0), 0),
    pendingCount: bookings.filter(b => b.status === 'pending').length,
    completedCount: bookings.filter(b => b.status === 'completed').length,
    totalBookings: bookings.length
  };

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-5xl font-display font-bold">CRM Dashboard</h1>
        <div className="flex gap-4">
          <div className="glass px-6 py-3 rounded-2xl flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest">Live Updates</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <StatCard title="Total Revenue" value={`$${stats.totalRevenue}`} icon={DollarSign} color="text-green-500" />
        <StatCard title="Pending" value={stats.pendingCount} icon={Clock} color="text-yellow-500" />
        <StatCard title="Completed" value={stats.completedCount} icon={CheckCircle} color="text-blue-500" />
        <StatCard title="Total Bookings" value={stats.totalBookings} icon={TrendingUp} color="text-purple-500" />
      </div>

      {/* Bookings Table */}
      <div className="glass rounded-[40px] overflow-hidden">
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-xl font-bold">Recent Appointments</h3>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white/5 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">Export CSV</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-zinc-500 text-[10px] uppercase tracking-widest">
                <th className="px-8 py-4 font-medium">Customer</th>
                <th className="px-8 py-4 font-medium">Vehicle</th>
                <th className="px-8 py-4 font-medium">Service</th>
                <th className="px-8 py-4 font-medium">Schedule</th>
                <th className="px-8 py-4 font-medium">Total</th>
                <th className="px-8 py-4 font-medium">Status</th>
                <th className="px-8 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-6">
                    <p className="font-bold">{b.name}</p>
                    <p className="text-xs text-zinc-500">{b.phone}</p>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm">{b.vehicle.year} {b.vehicle.make} {b.vehicle.model}</p>
                    <p className="text-[10px] text-zinc-500 uppercase">{b.vehicle.type}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-wrap gap-1">
                      {b.services.map(s => (
                        <span key={s} className="px-2 py-0.5 bg-electric-blue/10 text-electric-blue text-[10px] rounded-full uppercase font-bold">{s}</span>
                      ))}
                      {b.serviceType === 'mobile' && (
                        <span className="px-2 py-0.5 bg-gold/10 text-gold text-[10px] rounded-full uppercase font-bold flex items-center gap-1">
                          <MapPin size={8} /> Mobile
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="text-sm">{b.date}</p>
                    <p className="text-xs text-zinc-500">{b.time}</p>
                  </td>
                  <td className="px-8 py-6 font-bold text-electric-blue">${b.total}</td>
                  <td className="px-8 py-6">
                    <select 
                      value={b.status} 
                      onChange={(e) => updateStatus(b.id!, e.target.value)}
                      className={`text-[10px] font-bold uppercase tracking-widest rounded-full px-3 py-1 bg-zinc-900 border-none outline-none cursor-pointer ${
                        b.status === 'completed' ? 'text-green-500' : 
                        b.status === 'pending' ? 'text-yellow-500' : 
                        b.status === 'confirmed' ? 'text-blue-500' : 'text-red-500'
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => deleteBooking(b.id!)}
                      className="p-2 text-zinc-600 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bookings.length === 0 && !loading && (
            <div className="p-20 text-center text-zinc-500 italic">No bookings found.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }: any) {
  return (
    <div className="glass p-8 rounded-3xl">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">{title}</span>
        <Icon size={20} className={color} />
      </div>
      <p className="text-3xl font-display font-bold">{value}</p>
    </div>
  );
}
