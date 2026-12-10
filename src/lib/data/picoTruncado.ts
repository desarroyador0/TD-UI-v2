export type VehicleCategory = 'ejecutivo' | '4x4' | 'urbano' | 'electrico';

export type RideStatus = 'idle' | 'searching' | 'assigned' | 'en_route' | 'completed';

export interface VehicleFeature {
  icon: 'climate' | 'speed' | 'electric' | 'trunk' | 'awd' | 'wifi' | 'shield';
  title: string;
  subtitle: string;
}

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  category: VehicleCategory;
  categoryLabel: string;
  image: string;
  imageBg: 'blush' | 'dark';
  distanceMeters: number;
  etaMinutes: number;
  priceTrip: number;
  pricePerKm: number;
  driver: {
    name: string;
    rating: number;
    trips: number;
    plate: string;
    yearsLocal: number;
  };
  tags: string[];
  features: VehicleFeature[];
  mapPos: { x: number; y: number };
  isNearest?: boolean;
  isElectric?: boolean;
  seats: number;
}

export interface Landmark {
  id: string;
  name: string;
  shortName: string;
  zone: string;
  x: number;
  y: number;
}

export interface SavedRouteOffer {
  id: string;
  title: string;
  subtitle: string;
  offersCount: number;
  originId: string;
  destinationId: string;
  distanceKm: number;
  etaMinutes: number;
  estimatedPrice: number;
  vehicleCategory: VehicleCategory;
}

export interface TripRecord {
  id: string;
  dateLabel: string;
  vehicleName: string;
  route: string;
  duration: string;
  amount: number;
  paymentMethod: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
}

export const PICO_TRUNCADO_LANDMARKS: Landmark[] = [
  {
    id: 'plaza',
    name: 'Plaza San Martín (Centro)',
    shortName: 'Plaza San Martín',
    zone: 'Av. San Martín y Gdor. Gregores',
    x: 48,
    y: 48,
  },
  {
    id: 'hospital',
    name: 'Hospital Distrital Pico Truncado',
    shortName: 'Hospital Distrital',
    zone: 'Calle Sarmiento 740',
    x: 34,
    y: 34,
  },
  {
    id: 'terminal',
    name: 'Terminal de Ómnibus',
    shortName: 'Terminal',
    zone: 'Av. 20 de Noviembre',
    x: 68,
    y: 58,
  },
  {
    id: 'ypf',
    name: 'Base Operativa YPF / Zona Industrial',
    shortName: 'Base YPF / Ind.',
    zone: 'Acceso Ruta Prov. 12 Norte',
    x: 82,
    y: 22,
  },
  {
    id: '400viv',
    name: 'Barrio 400 Viviendas',
    shortName: 'B° 400 Viv.',
    zone: 'Sector Oeste',
    x: 22,
    y: 64,
  },
  {
    id: 'eolico',
    name: 'Parque Eólico Jorge Romanutti',
    shortName: 'Parque Eólico',
    zone: 'Ruta Prov. 43 Sur',
    x: 56,
    y: 82,
  },
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'audi-etron-gt',
    name: 'Audi e-tron GT',
    brand: 'Audi',
    category: 'ejecutivo',
    categoryLabel: 'Ejecutivo',
    image: '/cars/car-obsidian-apricot.jpg',
    imageBg: 'blush',
    distanceMeters: 420,
    etaMinutes: 3,
    priceTrip: 3400,
    pricePerKm: 850,
    driver: {
      name: 'Martín Paredes',
      rating: 4.98,
      trips: 1420,
      plate: 'AF 482 PT',
      yearsLocal: 8,
    },
    tags: ['Climatización', 'Baúl amplio', 'Wi-Fi a bordo'],
    features: [
      { icon: 'climate', title: 'Climatización', subtitle: 'Bi-zona patagónica' },
      { icon: 'speed', title: 'Respuesta', subtitle: 'Llegada en 3 min' },
      { icon: 'wifi', title: 'Conectividad', subtitle: 'Wi-Fi Starlink' },
    ],
    mapPos: { x: 43, y: 42 },
    isNearest: true,
    seats: 4,
  },
  {
    id: 'porsche-taycan',
    name: 'Porsche Taycan',
    brand: 'Porsche',
    category: 'electrico',
    categoryLabel: 'Lujo Eléctrico',
    image: '/cars/car-silver-dark.jpg',
    imageBg: 'dark',
    distanceMeters: 680,
    etaMinutes: 4,
    priceTrip: 4800,
    pricePerKm: 1150,
    driver: {
      name: 'Lucía Fernández',
      rating: 5.0,
      trips: 912,
      plate: 'AG 109 SC',
      yearsLocal: 6,
    },
    tags: ['Climatización', 'Wi-Fi a bordo', 'Silencioso'],
    features: [
      { icon: 'climate', title: 'Climatización', subtitle: 'Bi-zona automática' },
      { icon: 'speed', title: 'Aceleración', subtitle: '4.2s · 0-100 km/h' },
      { icon: 'electric', title: 'Eléctrico', subtitle: '100% Cero emisiones' },
    ],
    mapPos: { x: 58, y: 40 },
    isElectric: true,
    seats: 4,
  },
  {
    id: 'lexus-sw4',
    name: 'Lexus RX 4x4',
    brand: 'Lexus',
    category: '4x4',
    categoryLabel: '4x4 Patagónica',
    image: '/cars/car-bronze-suv.jpg',
    imageBg: 'dark',
    distanceMeters: 950,
    etaMinutes: 5,
    priceTrip: 4200,
    pricePerKm: 980,
    driver: {
      name: 'Carlos Mansilla',
      rating: 4.96,
      trips: 2180,
      plate: 'AE 774 PT',
      yearsLocal: 11,
    },
    tags: ['Climatización', 'Baúl amplio', 'Tracción 4x4', 'Apto mascotas'],
    features: [
      { icon: 'awd', title: 'Tracción 4x4', subtitle: 'Apta ripio y ruta 12' },
      { icon: 'trunk', title: 'Baúl amplio', subtitle: 'Ideal equipaje / valijas' },
      { icon: 'shield', title: 'Seguridad', subtitle: 'Monitoreo GPS 24h' },
    ],
    mapPos: { x: 63, y: 55 },
    seats: 5,
  },
  {
    id: 'corolla-exec',
    name: 'Toyota Corolla GR',
    brand: 'Toyota',
    category: 'urbano',
    categoryLabel: 'Urbano Plus',
    image: '/cars/car-obsidian-apricot.jpg',
    imageBg: 'blush',
    distanceMeters: 310,
    etaMinutes: 2,
    priceTrip: 2800,
    pricePerKm: 720,
    driver: {
      name: 'Sofía Quinteros',
      rating: 4.97,
      trips: 1105,
      plate: 'AF 901 PT',
      yearsLocal: 5,
    },
    tags: ['Climatización', 'Apto mascotas'],
    features: [
      { icon: 'climate', title: 'Climatización', subtitle: 'Calefacción rápida' },
      { icon: 'trunk', title: 'Baúl amplio', subtitle: '470 litros' },
      { icon: 'shield', title: 'Chofer local', subtitle: 'Verificado municipal' },
    ],
    mapPos: { x: 37, y: 56 },
    seats: 4,
  },
  {
    id: 'hilux-srx',
    name: 'Toyota SW4 Diamond',
    brand: 'Toyota',
    category: '4x4',
    categoryLabel: '4x4 Corporativa',
    image: '/cars/car-bronze-suv.jpg',
    imageBg: 'dark',
    distanceMeters: 1240,
    etaMinutes: 6,
    priceTrip: 4500,
    pricePerKm: 1050,
    driver: {
      name: 'Diego Morales',
      rating: 4.94,
      trips: 1640,
      plate: 'AG 332 PT',
      yearsLocal: 9,
    },
    tags: ['Climatización', 'Baúl amplio', 'Tracción 4x4', 'Wi-Fi a bordo'],
    features: [
      { icon: 'awd', title: 'Tracción 4x4', subtitle: 'Yacimientos y Ruta 43' },
      { icon: 'climate', title: 'Climatización', subtitle: 'Tri-zona térmica' },
      { icon: 'trunk', title: 'Gran capacidad', subtitle: 'Hasta 6 pasajeros' },
    ],
    mapPos: { x: 74, y: 31 },
    seats: 6,
  },
  {
    id: 'mercedes-eqe',
    name: 'Mercedes EQE 350',
    brand: 'Mercedes',
    category: 'electrico',
    categoryLabel: 'Lujo Eléctrico',
    image: '/cars/car-silver-dark.jpg',
    imageBg: 'dark',
    distanceMeters: 860,
    etaMinutes: 4,
    priceTrip: 5200,
    pricePerKm: 1200,
    driver: {
      name: 'Fernando Alarcón',
      rating: 4.99,
      trips: 640,
      plate: 'AG 510 SC',
      yearsLocal: 7,
    },
    tags: ['Climatización', 'Wi-Fi a bordo', 'Baúl amplio'],
    features: [
      { icon: 'electric', title: 'Eléctrico', subtitle: 'Autonomía 520 km' },
      { icon: 'climate', title: 'Climatización', subtitle: 'Asientos calefaccionados' },
      { icon: 'wifi', title: 'Ejecutivo', subtitle: 'Cargador USB-C y Wi-Fi' },
    ],
    mapPos: { x: 30, y: 40 },
    isElectric: true,
    seats: 4,
  },
];

export const SAVED_ROUTES: SavedRouteOffer[] = [
  {
    id: 'route-terminal',
    title: '3 vehículos cerca',
    subtitle: 'Plaza San Martín → Terminal de Ómnibus',
    offersCount: 3,
    originId: 'plaza',
    destinationId: 'terminal',
    distanceKm: 1.8,
    etaMinutes: 4,
    estimatedPrice: 2900,
    vehicleCategory: 'urbano',
  },
  {
    id: 'route-ypf',
    title: '5 traslados corporativos',
    subtitle: 'Centro → Base YPF / Zona Industrial',
    offersCount: 5,
    originId: 'plaza',
    destinationId: 'ypf',
    distanceKm: 5.4,
    etaMinutes: 8,
    estimatedPrice: 4500,
    vehicleCategory: '4x4',
  },
  {
    id: 'route-hospital',
    title: '4 unidades prioritarias',
    subtitle: 'B° 400 Viviendas → Hospital Distrital',
    offersCount: 4,
    originId: '400viv',
    destinationId: 'hospital',
    distanceKm: 2.3,
    etaMinutes: 5,
    estimatedPrice: 3100,
    vehicleCategory: 'ejecutivo',
  },
];

export const TRIP_HISTORY: TripRecord[] = [
  {
    id: 'tr-1',
    dateLabel: '10 Dic, 18:45',
    vehicleName: 'Audi e-tron GT',
    route: 'Plaza San Martín → Terminal',
    duration: '11 min',
    amount: 3400,
    paymentMethod: 'Saldo TruncadoGo',
  },
  {
    id: 'tr-2',
    dateLabel: '8 Dic, 07:15',
    vehicleName: 'Lexus RX 4x4',
    route: 'Centro → Base YPF Ruta 12',
    duration: '16 min',
    amount: 4500,
    paymentMethod: 'Mastercard •• 4821',
  },
  {
    id: 'tr-3',
    dateLabel: '6 Dic, 21:20',
    vehicleName: 'Porsche Taycan',
    route: 'Hospital Distrital → B° 400 Viv.',
    duration: '9 min',
    amount: 4800,
    paymentMethod: 'Mercado Pago',
  },
  {
    id: 'tr-4',
    dateLabel: '3 Dic, 14:10',
    vehicleName: 'Toyota Corolla GR',
    route: 'Av. Gdor. Gregores → Parque Eólico',
    duration: '13 min',
    amount: 2800,
    paymentMethod: 'Saldo TruncadoGo',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Tarifa fija en horas pico',
    body: 'Sin recargo por viento fuerte hoy en todo Pico Truncado.',
    time: 'Hace 5 min',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Nueva unidad 4x4 disponible',
    body: 'Lexus RX 4x4 incorporada para traslados a Ruta 12 y Yacimientos.',
    time: 'Hace 42 min',
    unread: true,
  },
  {
    id: 'n3',
    title: 'Recarga acreditada',
    body: 'Se acreditaron $25.000,00 en tu billetera TruncadoGo.',
    time: 'Ayer',
    unread: false,
  },
];

export function formatARS(value: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatARSExact(value: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
