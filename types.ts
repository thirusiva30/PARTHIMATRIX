/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TruckStatus = 'active' | 'alert' | 'offline' | 'warning';

export interface Truck {
  id: string;
  nickname: string;
  driver: string;
  status: TruckStatus;
  lat: number;
  lng: number;
  speed: number;
  fuel: number;
  kmToday: number;
  nextService: string;
  lastService: string;
  lastLocation: string;
  country: string;
}

export interface ComplianceRecord {
  id: number;
  truckId: string;
  type: string;
  expiry: string;
  status: 'ok' | 'critical' | 'warning' | 'expired';
}

export interface FuelLog {
  id: number;
  truckId: string;
  day: string;
  expected: number;
  actual: number;
}

export interface Driver {
  id: number;
  name: string;
  truckId: string;
  score: number;
  hardBrakes: number;
  overspeeding: number;
  fuelWaste: number;
}

export interface Alert {
  id: number;
  type: 'critical' | 'warning' | 'info';
  truckId: string;
  message: string;
  resolved: boolean;
  time: string;
}

export interface Mechanic {
  id: number;
  name: string;
  shop: string;
  phone: string;
  rating: number;
  distance: number;
  speciality: string;
  available: boolean;
  country: string;
}

export interface Booking {
  id: number;
  truckId: string;
  mechanicId: number;
  serviceType: string;
  date: string;
  status: 'confirmed' | 'completed' | 'cancelled';
  cost: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
