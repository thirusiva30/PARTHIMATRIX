import { Truck, ComplianceRecord, FuelLog, Driver, Alert, Mechanic } from './types';

export const INITIAL_TRUCKS: Truck[] = [
  { id: "US-CA-TRK-001", nickname: "Truck 1", driver: "James Whitfield", status: "active", lat: 37.7749, lng: -122.4194, speed: 58, fuel: 82, kmToday: 210, nextService: "2025-05-15", lastLocation: "San Francisco Bay Bridge", country: "USA", lastService: "2025-01-10" },
  { id: "DE-BW-TRK-002", nickname: "Truck 2", driver: "Klaus Hoffmann", status: "active", lat: 48.7758, lng: 9.1829, speed: 44, fuel: 61, kmToday: 178, nextService: "2025-05-20", lastLocation: "Stuttgart Autobahn A8", country: "Germany", lastService: "2025-02-01" },
  { id: "JP-TK-TRK-003", nickname: "Truck 3", driver: "Hiroshi Tanaka", status: "alert", lat: 35.6762, lng: 139.6503, speed: 0, fuel: 28, kmToday: 290, nextService: "2025-04-10", lastLocation: "Tokyo Expressway C2", country: "Japan", lastService: "2024-11-15" },
  { id: "BR-SP-TRK-004", nickname: "Truck 4", driver: "Carlos Mendes", status: "active", lat: -23.5505, lng: -46.6333, speed: 67, fuel: 91, kmToday: 145, nextService: "2025-06-01", lastLocation: "Sao Paulo Rodovia Anhanguera", country: "Brazil", lastService: "2025-03-01" },
  { id: "AU-NSW-TRK-005", nickname: "Truck 5", driver: "Liam O'Brien", status: "active", lat: -33.8688, lng: 151.2093, speed: 51, fuel: 74, kmToday: 98, nextService: "2025-04-28", lastLocation: "Sydney Harbour Tunnel", country: "Australia", lastService: "2025-02-20" },
  { id: "ZA-GP-TRK-006", nickname: "Truck 6", driver: "Thabo Nkosi", status: "offline", lat: -26.2041, lng: 28.0473, speed: 0, fuel: 49, kmToday: 0, nextService: "2025-07-10", lastLocation: "Johannesburg N1 Highway", country: "South Africa", lastService: "2025-03-05" },
  { id: "AE-DXB-TRK-007", nickname: "Truck 7", driver: "Omar Al-Rashidi", status: "active", lat: 25.2048, lng: 55.2708, speed: 72, fuel: 88, kmToday: 167, nextService: "2025-06-15", lastLocation: "Dubai Sheikh Zayed Road", country: "UAE", lastService: "2025-03-10" },
  { id: "GB-LDN-TRK-008", nickname: "Truck 8", driver: "Oliver Hartley", status: "active", lat: 51.5074, lng: -0.1278, speed: 39, fuel: 66, kmToday: 113, nextService: "2025-05-25", lastLocation: "London M25 Motorway", country: "UK", lastService: "2025-02-15" },
  { id: "IN-MH-TRK-009", nickname: "Truck 9", driver: "Rahul Sharma", status: "alert", lat: 19.0760, lng: 72.8777, speed: 0, fuel: 35, kmToday: 180, nextService: "2025-04-20", lastLocation: "Mumbai Eastern Express High way", country: "India", lastService: "2024-12-01" },
  { id: "SG-TRK-010", nickname: "Truck 10", driver: "Wei Liang Chen", status: "active", lat: 1.3521, lng: 103.8198, speed: 55, fuel: 79, kmToday: 134, nextService: "2025-06-05", lastLocation: "Singapore PIE Expressway", country: "Singapore", lastService: "2025-03-08" },
];

export const INITIAL_COMPLIANCE: ComplianceRecord[] = [
  { id: 1, truckId: "US-CA-TRK-001", type: "Insurance", expiry: "2025-04-22", status: "critical" },
  { id: 2, truckId: "US-CA-TRK-001", type: "Registration", expiry: "2025-06-30", status: "ok" },
  { id: 3, truckId: "US-CA-TRK-001", type: "DOT Inspection", expiry: "2025-07-15", status: "ok" },
  { id: 4, truckId: "DE-BW-TRK-002", type: "Insurance", expiry: "2025-05-10", status: "warning" },
  { id: 5, truckId: "DE-BW-TRK-002", type: "TUV Certificate", expiry: "2025-04-30", status: "warning" },
  { id: 6, truckId: "JP-TK-TRK-003", type: "Insurance", expiry: "2025-03-31", status: "expired" },
  { id: 7, truckId: "JP-TK-TRK-003", type: "Shaken Certificate", expiry: "2025-04-15", status: "critical" },
  { id: 8, truckId: "BR-SP-TRK-004", type: "ANTT License", expiry: "2025-08-20", status: "ok" },
  { id: 9, truckId: "AU-NSW-TRK-005", type: "CTP Insurance", expiry: "2025-04-28", status: "warning" },
  { id: 10, truckId: "ZA-GP-TRK-006", type: "Insurance", expiry: "2025-09-10", status: "ok" },
  { id: 11, truckId: "AE-DXB-TRK-007", type: "Mulkiya Reg", expiry: "2025-12-31", status: "ok" },
  { id: 12, truckId: "GB-LDN-TRK-008", type: "MOT Certificate", expiry: "2025-05-05", status: "warning" },
  { id: 13, truckId: "IN-MH-TRK-009", type: "Insurance", expiry: "2025-03-20", status: "expired" },
  { id: 14, truckId: "IN-MH-TRK-009", type: "Fitness Certificate", expiry: "2025-04-10", status: "critical" },
  { id: 15, truckId: "SG-TRK-010", type: "LTA Inspection", expiry: "2025-06-20", status: "ok" },
];

export const INITIAL_FUEL_LOGS: FuelLog[] = [
  { id: 1, truckId: "JP-TK-TRK-003", day: "Mon", expected: 52, actual: 74 },
  { id: 2, truckId: "JP-TK-TRK-003", day: "Tue", expected: 49, actual: 52 },
  { id: 3, truckId: "JP-TK-TRK-003", day: "Wed", expected: 54, actual: 78 },
  { id: 4, truckId: "JP-TK-TRK-003", day: "Thu", expected: 51, actual: 55 },
  { id: 5, truckId: "JP-TK-TRK-003", day: "Fri", expected: 53, actual: 57 },
  { id: 6, truckId: "US-CA-TRK-001", day: "Mon", expected: 58, actual: 60 },
  { id: 7, truckId: "US-CA-TRK-001", day: "Tue", expected: 55, actual: 57 },
  { id: 8, truckId: "US-CA-TRK-001", day: "Wed", expected: 52, actual: 53 },
  { id: 9, truckId: "IN-MH-TRK-009", day: "Mon", expected: 50, actual: 71 },
  { id: 10, truckId: "IN-MH-TRK-009", day: "Tue", expected: 48, actual: 52 },
  { id: 11, truckId: "IN-MH-TRK-009", day: "Wed", expected: 52, actual: 75 },
  { id: 12, truckId: "AE-DXB-TRK-007", day: "Mon", expected: 62, actual: 64 },
  { id: 13, truckId: "AE-DXB-TRK-007", day: "Tue", expected: 60, actual: 62 },
];

export const INITIAL_DRIVERS: Driver[] = [
  { id: 1, name: "James Whitfield", truckId: "US-CA-TRK-001", score: 72, hardBrakes: 5, overspeeding: 3, fuelWaste: 420 },
  { id: 2, name: "Klaus Hoffmann", truckId: "DE-BW-TRK-002", score: 85, hardBrakes: 2, overspeeding: 1, fuelWaste: 180 },
  { id: 3, name: "Hiroshi Tanaka", truckId: "JP-TK-TRK-003", score: 28, hardBrakes: 19, overspeeding: 12, fuelWaste: 2900 },
  { id: 4, name: "Carlos Mendes", truckId: "BR-SP-TRK-004", score: 91, hardBrakes: 0, overspeeding: 0, fuelWaste: 60 },
  { id: 5, name: "Liam O'Brien", truckId: "AU-NSW-TRK-005", score: 67, hardBrakes: 6, overspeeding: 4, fuelWaste: 550 },
  { id: 6, name: "Thabo Nkosi", truckId: "ZA-GP-TRK-006", score: 80, hardBrakes: 3, overspeeding: 1, fuelWaste: 210 },
  { id: 7, name: "Omar Al-Rashidi", truckId: "AE-DXB-TRK-007", score: 88, hardBrakes: 1, overspeeding: 0, fuelWaste: 90 },
  { id: 8, name: "Oliver Hartley", truckId: "GB-LDN-TRK-008", score: 74, hardBrakes: 4, overspeeding: 2, fuelWaste: 310 },
  { id: 9, name: "Rahul Sharma", truckId: "IN-MH-TRK-009", score: 31, hardBrakes: 17, overspeeding: 11, fuelWaste: 2600 },
  { id: 10, name: "Wei Liang Chen", truckId: "SG-TRK-010", score: 93, hardBrakes: 0, overspeeding: 0, fuelWaste: 40 },
];

export const INITIAL_ALERTS: Alert[] = [
  { id: 1, type: "critical", truckId: "JP-TK-TRK-003", message: "Insurance EXPIRED Mar 31. Truck cannot legally operate.", resolved: false, time: "07:02 AM" },
  { id: 2, type: "critical", truckId: "US-CA-TRK-001", message: "Insurance expires Apr 22 — TOMORROW. Renew immediately.", resolved: false, time: "07:02 AM" },
  { id: 3, type: "critical", truckId: "IN-MH-TRK-009", message: "Insurance EXPIRED Mar 20. Truck grounded.", resolved: false, time: "07:02 AM" },
  { id: 4, type: "warning", truckId: "JP-TK-TRK-003", message: "Fuel anomaly: Reported 78L, expected 54L. Variance 44%.", resolved: false, time: "06:45 AM" },
  { id: 5, type: "warning", truckId: "IN-MH-TRK-009", message: "Fuel anomaly: Reported 75L, expected 52L. Variance 44%.", resolved: false, time: "06:48 AM" },
  { id: 6, type: "warning", truckId: "JP-TK-TRK-003", message: "Breakdown risk HIGH (81%). Service overdue 160+ days.", resolved: false, time: "07:02 AM" },
  { id: 7, type: "warning", truckId: "AU-NSW-TRK-005", message: "CTP Insurance expires Apr 28 — 7 days remaining.", resolved: false, time: "07:02 AM" },
  { id: 8, type: "warning", truckId: "GB-LDN-TRK-008", message: "MOT Certificate expires May 5. Book test now.", resolved: false, time: "07:02 AM" },
  { id: 9, type: "info", truckId: "BR-SP-TRK-004", message: "Truck 4 completed Sao Paulo-Campinas route. 145 km.", resolved: false, time: "08:15 AM" },
  { id: 10, type: "info", truckId: "AE-DXB-TRK-007", message: "Truck 7 completed Dubai-Abu Dhabi corridor. 167 km.", resolved: false, time: "09:00 AM" },
];

export const MECHANICS: Mechanic[] = [
  { id: 1, name: "Marcus Webb", shop: "Webb Truck Services", phone: "+1 415 555 0134", rating: 4.8, distance: 2.1, speciality: "Engine & Transmission", available: true, country: "USA" },
  { id: 2, name: "Heinrich Braun", shop: "Braun Fahrzeugservice", phone: "+49 711 555 0198", rating: 4.7, distance: 3.2, speciality: "Full Service & TUV", available: true, country: "Germany" },
  { id: 3, name: "Kenji Yamamoto", shop: "Yamamoto Auto Works", phone: "+81 3 5555 0167", rating: 4.9, distance: 1.5, speciality: "Shaken & Full Service", available: true, country: "Japan" },
  { id: 4, name: "Paulo Ferreira", shop: "Ferreira Transportes", phone: "+55 11 5555 0143", rating: 4.4, distance: 4.8, speciality: "Engine & Bodywork", available: true, country: "Brazil" },
  { id: 5, name: "Shane Connolly", shop: "Connolly Heavy Vehicles", phone: "+61 2 5555 0112", rating: 4.6, distance: 2.9, speciality: "Tyres & Brakes", available: true, country: "Australia" },
  { id: 6, name: "Ahmed Al-Mansoori", shop: "Al-Mansoori Garage", phone: "+971 4 555 0189", rating: 4.8, distance: 1.8, speciality: "AC & Electrical", available: true, country: "UAE" },
  { id: 7, name: "Robert Ashford", shop: "Ashford Fleet Services", phone: "+44 20 5555 0176", rating: 4.5, distance: 3.6, speciality: "MOT & Full Service", available: true, country: "UK" },
];
