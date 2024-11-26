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
  vehicle: Vehicle;
  tripFrom: Place;
  tripTo: Place;
  distance: number;
  time: number;
  date: string;
  fuelRemaining: number;
  driving: DrivingType;
  trafficConditions: TrafficConditions;
  route?: string;
  notes?: string;
  load?: string;
};

export type TripStats = {
  id: number;
  vehicle: Vehicle;
  tripFrom: Place;
  tripTo: Place;
  route: string;
  distance: number;
  timesTraveled: number;
  avgTime: number;
  avgCost: number;
  avgTraffic: number;
}

export type Repair = {
  id: number;
  date: string;
  cost: number;
  totalKmsAtRepair: number;
  vehicle: Vehicle;
  notes?: string;
}

export type Inspection = {
  id: number;
  date: string;
  vehicle: Vehicle;
  notes?: string;
}

export type Refuel = {
  id: number;
  date: number;
  cost: number;
  liters: number;
  fuelRemaining: number;
  totalKmsAtRefuel: number;
  vehicle: Vehicle;
}

export type VehicleStats = {
  vehicle: Vehicle;
  repairs: Repair[];
  inspections: Inspection[];
  refuels: Refuel[];
  expectedMaxAutonomy: number;
  expectedAvgCostPerKm: number;
  expectedAvgFuelConsumptionPerKm: number;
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
}