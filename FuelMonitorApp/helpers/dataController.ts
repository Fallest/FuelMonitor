import { Inspection, Place, Refuel, Repair, Trip, TripStats, Vehicle } from "@constants/types";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { readJsonImportFile } from "./test";

export const AsyncStorageKeyValues = {
  trips: 'trips',
  vehicles: 'vehicles',
  stats: 'stats',
  repairs: 'repairs',
  refuels: 'refuels',
  places: 'places',
  inspections: 'inspections'
}

export const loadAllTestData = () => {
  let {
    trips,
    stats,
    refuels,
    inspections,
    repairs,
    places,
    vehicles,
  } = readJsonImportFile()

  storeTrips(trips);
  storeTripStats(stats);
  storeRefuels(refuels);
  storeInspections(inspections);
  storeRepairs(repairs);
  storePlaces(places);
  storeVehicles(vehicles);

  return [true];
}

/**
 * Returns a key's value from the Async Storage.
 * @param key Key of stored value
 * @returns Key's value if found
 */
export const getData = (key: typeof AsyncStorageKeyValues[keyof typeof AsyncStorageKeyValues]) => {
  const jsonValue = localStorage.getItem(key);
  return jsonValue != null ? JSON.parse(jsonValue) : null;
};

/**
 * Stores Trip objects in the AsyncStorage with the key "trips"
 */
export const storeTrip = (trip: Trip) => {
  let storedTrips = localStorage.getItem('trips');
  if (!storedTrips) {
    storedTrips = JSON.stringify([trip]);
  } else {
    let jsonValue: Trip[] = JSON.parse(storedTrips);
    jsonValue.push(trip);
    storedTrips = JSON.stringify(jsonValue);
  }
  localStorage.setItem('trips', storedTrips);
};

export const storeTrips = async (trips: Trip[]) => {
  trips.length > 0 ? trips.forEach(t => storeTrip(t)) : console.log("No trips found in the array")
}
/**
 * Stores Vehicle objects in the AsyncStorage with the key "vehicles"
 */
export const storeVehicle = (vehicle: Vehicle) => {
  let storedVehicles = localStorage.getItem('vehicles');
  if (!storedVehicles) {
    storedVehicles = JSON.stringify([vehicle]);
  } else {
    let jsonValue: Vehicle[] = JSON.parse(storedVehicles);
    jsonValue.push(vehicle);
    storedVehicles = JSON.stringify(jsonValue);
  }
  localStorage.setItem('vehicles', storedVehicles);
};

export const storeVehicles = async (vehicles: Vehicle[]) => {
  vehicles.length > 0 ? vehicles.forEach(t => storeVehicle(t)) : console.log("No vehicles found in the array")
}

/**
 * Stores TripStats objects in the AsyncStorage with the key "stats"
 */
export const storeTripStat = (stats: TripStats) => {
  let storedTripStatss = localStorage.getItem('stats');
  if (!storedTripStatss) {
    storedTripStatss = JSON.stringify([stats]);
  } else {
    let jsonValue: TripStats[] = JSON.parse(storedTripStatss);
    jsonValue.push(stats);
    storedTripStatss = JSON.stringify(jsonValue);
  }
  localStorage.setItem('stats', storedTripStatss);
};

export const storeTripStats = async (stats: TripStats[]) => {
  stats.length > 0 ? stats.forEach(t => storeTripStat(t)) : console.log("No stats found in the array")
}

/**
 * Stores Repair objects in the AsyncStorage with the key "repairs"
 */
export const storeRepair = (repair: Repair) => {
  let storedRepairs = localStorage.getItem('repairs');
  if (!storedRepairs) {
    storedRepairs = JSON.stringify([repair]);
  } else {
    let jsonValue: Repair[] = JSON.parse(storedRepairs);
    jsonValue.push(repair);
    storedRepairs = JSON.stringify(jsonValue);
  }
  localStorage.setItem('repairs', storedRepairs);
};

export const storeRepairs = async (repairs: Repair[]) => {
  repairs.length > 0 ? repairs.forEach(t => storeRepair(t)) : console.log("No repairs found in the array")
}

/**
 * Stores Refuel objects in the AsyncStorage with the key "refuels"
 */
export const storeRefuel = (refuel: Refuel) => {
  let storedRefuels = localStorage.getItem('refuels');
  if (!storedRefuels) {
    storedRefuels = JSON.stringify([refuel]);
  } else {
    let jsonValue: Refuel[] = JSON.parse(storedRefuels);
    jsonValue.push(refuel);
    storedRefuels = JSON.stringify(jsonValue);
  }
  localStorage.setItem('refuels', storedRefuels);
};

export const storeRefuels = async (refuels: Refuel[]) => {
  refuels.length > 0 ? refuels.forEach(t => storeRefuel(t)) : console.log("No refuels found in the array")
}

/**
 * Stores Place objects in the AsyncStorage with the key "places"
 */
export const storePlace = (place: Place) => {
  let storedPlaces = localStorage.getItem('places');
  if (!storedPlaces) {
    storedPlaces = JSON.stringify([place]);
  } else {
    let jsonValue: Place[] = JSON.parse(storedPlaces);
    jsonValue.push(place);
    storedPlaces = JSON.stringify(jsonValue);
  }
  localStorage.setItem('places', storedPlaces);
};

export const storePlaces = async (places: Place[]) => {
  places.length > 0 ? places.forEach(t => storePlace(t)) : console.log("No places found in the array")
}

/**
 * Stores Inspection objects in the AsyncStorage with the key "inspections"
 */
export const storeInspection = (inspection: Inspection) => {
  let storedInspections = localStorage.getItem('inspections');
  if (!storedInspections) {
    storedInspections = JSON.stringify([inspection]);
  } else {
    let jsonValue: Inspection[] = JSON.parse(storedInspections);
    jsonValue.push(inspection);
    storedInspections = JSON.stringify(jsonValue);
  }
  localStorage.setItem('inspections', storedInspections);
};

export const storeInspections = async (inspections: Inspection[]) => {
  inspections.length > 0 ? inspections.forEach(t => storeInspection(t)) : console.log("No inspections found in the array")
}