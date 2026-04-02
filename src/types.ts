export interface Vehicle {
  type: 'sedan' | 'suv' | 'truck' | 'luxury';
  make: string;
  model: string;
  year: number;
}

export interface Booking {
  id?: string;
  userId?: string;
  name: string;
  phone: string;
  email: string;
  address?: string;
  serviceType: 'in-shop' | 'mobile';
  vehicle: Vehicle;
  tintLevel?: string;
  services: string[];
  date: string;
  time: string;
  total: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  technicianId?: string;
  createdAt: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  category: 'tint' | 'ceramic' | 'detailing';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'client' | 'technician';
}
