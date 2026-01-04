export const ODrivingType = {
  PASSIVE: 'PASSIVE',
  AGGRESSIVE: 'AGGRESSIVE',
  ECO: 'ECO',
  URBAN: 'URBAN',
  HIGHWAY: 'HIGHWAY',
} as const;

export type DrivingType = typeof ODrivingType[keyof typeof ODrivingType];

export const OFuelType = {
  GASOLINE: 'GASOLINE',
  DIESEL: 'DIESEL',
} as const;

export type FuelType = typeof OFuelType[keyof typeof OFuelType];

export const OTrafficConditions = {
  NO_TRAFFIC: 'NO_TRAFFIC',
  LOW_TRAFFIC: 'LOW_TRAFFIC',
  HIGH_TRAFFIC: 'HIGH_TRAFFIC',
  DENSE_TRAFFIC: 'DENSE_TRAFFIC'
} as const;

export type TrafficConditions = typeof OTrafficConditions[keyof typeof OTrafficConditions];

export type Place = {
  name: string;
  latitude?: number;
  longitude?: number;
  zoom?: number;
}

export const OVehicleType = {
  CAR: 'CAR',
  MOTORCYCLE: 'MOTORCYCLE',
} as const

export type VehicleType = typeof OVehicleType[keyof typeof OVehicleType];

export type Vehicle = {
  licensePlate: string;
  model: string;
  odometer: number;
  type: VehicleType;
  fuelType: FuelType;
  vin?: string;
}

export type Trip = {
  id: number;
  vehicleId: string;
  tripFrom: string;
  tripTo: string;
  distance: number;
  time: number;
  date: Date;
  fuelRemaining: number;
  driving: DrivingType;
  trafficConditions: TrafficConditions;
  route?: string;
  notes?: string;
  load?: string;
};

export type TripStats = {
  id: number;
  vehicleId: string;
  tripFrom: string;
  tripTo: string;
  route: string;
  distance: number;
  timesTraveled: number;
  avgTime: number;
  avgCost: number;
  avgTraffic: TrafficConditions;
}

export type Repair = {
  id: number;
  date: string;
  cost: number;
  totalKmsAtRepair: number;
  vehicleId: string;
  notes?: string;
}

export type Inspection = {
  id: number;
  date: string;
  vehicleId: string;
  notes?: string;
}

export type Refuel = {
  id: number;
  date: string;
  cost: number;
  liters: number;
  fuelRemaining: number;
  totalKmsAtRefuel: number;
  vehicleId: string;
}

export type VehicleStats = {
  vehicleId: string;
  repairIds: string[];
  inspectionIds: string[];
  refuelIds: string[];
  expectedMaxAutonomy: number;
  expectedAvgCostPerKm: number;
  expectedAvgFuelConsumptionPerKm: number;
}

export type Oferta = {
  idOferta: string;
  puesto: string;
  municipio: string;
  salario: number;
  jornada: string;
  textoLibreDifusion: string;
  categoria: string;
  subcategoria: string;
  ocupacionPrincipal: string;
}

// Types for the import helpers
export type ImportObject = {
  trips?: Trip[];
  stats?: TripStats[];
  refuels?: Refuel[];
  inspections?: Inspection[];
  repairs?: Repair[];
  places?: Place[];
  vehicles?: Vehicle[];
  ofertas?: Oferta[];
}