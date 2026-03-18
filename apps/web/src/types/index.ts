export interface Coffee {
  id: string;
  name: string;
  description: string;
  originCountry: string;
  originRegion: string;
  variety: string;
  process: string;
  roastLevel: string;
  flavorNotes: string[];
  scoreSca: number;
  priceCents: number;
  weightGrams: number;
  imageUrl: string;
  isActive: boolean;
  sweetness: number;
  acidity: number;
  body: number;
  bitterness: number;
  producer: Producer; // 👈 Aquí vive farmName
  latitude?: number;  // 👈 Necesario para el Mapa
  longitude?: number; // 👈 Necesario para el Mapa
  altitude?: number;  // 👈 Para la info de trazabilidad
}

export interface Producer {
  id: string;
  farmName: string; // 👈 Este es el campo que TS no encontraba
  country: string;
  region: string;
  altitudeMasl: number;
  certifications: string[];
  story: string;
  photoUrl: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl: string;
  role: string;
  flavorProfile: FlavorProfile | null;
}

export interface FlavorProfile {
  sweetness: number;
  acidity: number;
  body: number;
  bitterness: number;
  preferredOrigins: string[];
  preferredProcesses: string[];
  preferredRoast: string;
  flavorNotesLiked: string[];
}

export interface CartItem {
  id: string;
  product: Coffee;
  quantity: number;
  grindType: string;
}

export interface TraceabilityRecord {
  id: string;
  stage: string;
  description: string;
  location: string;
  latitude: number;
  longitude: number;
  timestamp: string;
  photoUrl: string;
}