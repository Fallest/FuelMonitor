import { Platform } from "react-native";
import { Inspection, Place, Refuel, Repair, Trip, TripStats, Vehicle } from "../customTypes/types";
import { readJsonImportFile } from "./test";
import * as SecureStore from 'expo-secure-store';

export const StorageKeyValues = {
  trips: 'trips',
  vehicles: 'vehicles',
  stats: 'stats',
  repairs: 'repairs',
  refuels: 'refuels',
  places: 'places',
  inspections: 'inspections'
}

export type StorageKeyValuesT = keyof typeof StorageKeyValues;

export const loadAllTestData = (resetAndroidData?: boolean) => {
  let {
    trips,
    stats,
    refuels,
    inspections,
    repairs,
    places,
    vehicles
  } = readJsonImportFile();

  if (Platform.OS == "android" && SecureStore.getItem('testDataLoaded') == 'true' && !resetAndroidData) return true;

  if (Platform.OS == "web") localStorage.clear();

  trips && storeTrips(trips, resetAndroidData);
  stats && storeTripStats(stats, resetAndroidData);
  refuels && storeRefuels(refuels, resetAndroidData);
  inspections && storeInspections(inspections, resetAndroidData);
  repairs && storeRepairs(repairs, resetAndroidData);
  places && storePlaces(places, resetAndroidData);
  vehicles && storeVehicles(vehicles, resetAndroidData);

  if (Platform.OS == "android") SecureStore.setItem('testDataLoaded', 'true');

  return true;
}

/**
 * Returns a key's value from the Async Storage.
 * @param key Key of stored value
 * @returns Key's value if found
 */
export const getData = (key: StorageKeyValuesT | any) => {
  let jsonValue: string | any;

  if (Platform.OS == 'web') jsonValue = localStorage.getItem(key);
  else jsonValue = SecureStore.getItem(key);

  return jsonValue != null ? JSON.parse(jsonValue) : null;
};

/**
 * Stores Trip objects in the AsyncStorage with the key "trips"
 */
export const storeTrip = (trip: Trip) => {
  let storedTrips = Platform.OS == 'web' ? localStorage.getItem('trips') : SecureStore.getItem('trips')
  if (!storedTrips) {
    storedTrips = JSON.stringify([trip]);
  } else {
    let jsonValue: Trip[] = JSON.parse(storedTrips);
    jsonValue.push(trip);
    storedTrips = JSON.stringify(jsonValue);
  }
  Platform.OS == 'web' ? localStorage.setItem('trips', storedTrips) : SecureStore.setItem('trips', storedTrips)
};

export const storeTrips = async (trips: Trip[], resetAndroidData?: boolean) => {
  if (resetAndroidData && Platform.OS === "android") SecureStore.setItem("trips", "");
  trips && trips.length > 0 ? trips.forEach(t => storeTrip(t)) : console.log("No trips found in the array")
}
/**
 * Stores Vehicle objects in the AsyncStorage with the key "vehicles"
 */
export const storeVehicle = (vehicle: Vehicle) => {
  let storedVehicles = Platform.OS == 'web' ? localStorage.getItem('vehicles') : SecureStore.getItem('vehicles')
  if (!storedVehicles) {
    storedVehicles = JSON.stringify([vehicle]);
  } else {
    let jsonValue: Vehicle[] = JSON.parse(storedVehicles);
    jsonValue.push(vehicle);
    storedVehicles = JSON.stringify(jsonValue);
  }
  Platform.OS == 'web' ? localStorage.setItem('vehicles', storedVehicles) : SecureStore.setItem('vehicles', storedVehicles)
};

export const storeVehicles = async (vehicles: Vehicle[], resetAndroidData?: boolean) => {
  if (resetAndroidData && Platform.OS === "android") SecureStore.setItem("vehicles", "");
  vehicles && vehicles.length > 0 ? vehicles.forEach(t => storeVehicle(t)) : console.log("No vehicles found in the array")
}

/**
 * Stores TripStats objects in the AsyncStorage with the key "stats"
 */
export const storeTripStat = (stats: TripStats) => {
  let storedTripStatss = Platform.OS == 'web' ? localStorage.getItem('stats') : SecureStore.getItem('stats')
  if (!storedTripStatss) {
    storedTripStatss = JSON.stringify([stats]);
  } else {
    let jsonValue: TripStats[] = JSON.parse(storedTripStatss);
    jsonValue.push(stats);
    storedTripStatss = JSON.stringify(jsonValue);
  }
  Platform.OS == 'web' ? localStorage.setItem('stats', storedTripStatss) : SecureStore.setItem('stats', storedTripStatss)
};

export const storeTripStats = async (stats: TripStats[], resetAndroidData?: boolean) => {
  if (resetAndroidData && Platform.OS === "android") SecureStore.setItem("stats", "");
  stats && stats.length > 0 ? stats.forEach(t => storeTripStat(t)) : console.log("No stats found in the array")
}

/**
 * Stores Repair objects in the AsyncStorage with the key "repairs"
 */
export const storeRepair = (repair: Repair) => {
  let storedRepairs = Platform.OS == 'web' ? localStorage.getItem('repairs') : SecureStore.getItem('repairs')
  if (!storedRepairs) {
    storedRepairs = JSON.stringify([repair]);
  } else {
    let jsonValue: Repair[] = JSON.parse(storedRepairs);
    jsonValue.push(repair);
    storedRepairs = JSON.stringify(jsonValue);
  }
  Platform.OS == 'web' ? localStorage.setItem('repairs', storedRepairs) : SecureStore.setItem('repairs', storedRepairs)
};

export const storeRepairs = async (repairs: Repair[], resetAndroidData?: boolean) => {
  if (resetAndroidData && Platform.OS === "android") SecureStore.setItem("repairs", "");
  repairs && repairs.length > 0 ? repairs.forEach(t => storeRepair(t)) : console.log("No repairs found in the array")
}

/**
 * Stores Refuel objects in the AsyncStorage with the key "refuels"
 */
export const storeRefuel = (refuel: Refuel) => {
  let storedRefuels = Platform.OS == 'web' ? localStorage.getItem('refuels') : SecureStore.getItem('refuels')
  if (!storedRefuels) {
    storedRefuels = JSON.stringify([refuel]);
  } else {
    let jsonValue: Refuel[] = JSON.parse(storedRefuels);
    jsonValue.push(refuel);
    storedRefuels = JSON.stringify(jsonValue);
  }
  Platform.OS == 'web' ? localStorage.setItem('refuels', storedRefuels) : SecureStore.setItem('refuels', storedRefuels)
};

export const storeRefuels = async (refuels: Refuel[], resetAndroidData?: boolean) => {
  if (resetAndroidData && Platform.OS === "android") SecureStore.setItem("refuels", "");
  refuels && refuels.length > 0 ? refuels.forEach(t => storeRefuel(t)) : console.log("No refuels found in the array")
}

/**
 * Stores Place objects in the AsyncStorage with the key "places"
 */
export const storePlace = (place: Place) => {
  let storedPlaces = Platform.OS == 'web' ? localStorage.getItem('places') : SecureStore.getItem('places')
  if (!storedPlaces) {
    storedPlaces = JSON.stringify([place]);
  } else {
    let jsonValue: Place[] = JSON.parse(storedPlaces);
    jsonValue.push(place);
    storedPlaces = JSON.stringify(jsonValue);
  }
  Platform.OS == 'web' ? localStorage.setItem('places', storedPlaces) : SecureStore.setItem('places', storedPlaces)
};

export const storePlaces = async (places: Place[], resetAndroidData?: boolean) => {
  if (resetAndroidData && Platform.OS === "android") SecureStore.setItem("places", "");
  places && places.length > 0 ? places.forEach(t => storePlace(t)) : console.log("No places found in the array")
}

/**
 * Stores Inspection objects in the AsyncStorage with the key "inspections"
 */
export const storeInspection = (inspection: Inspection) => {
  let storedInspections = Platform.OS == 'web' ? localStorage.getItem('inspections') : SecureStore.getItem('inspections')
  if (!storedInspections) {
    storedInspections = JSON.stringify([inspection]);
  } else {
    let jsonValue: Inspection[] = JSON.parse(storedInspections);
    jsonValue.push(inspection);
    storedInspections = JSON.stringify(jsonValue);
  }
  Platform.OS == 'web' ? localStorage.setItem('inspections', storedInspections) : SecureStore.setItem('inspections', storedInspections)
};

export const storeInspections = async (inspections: Inspection[], resetAndroidData?: boolean) => {
  if (resetAndroidData && Platform.OS === "android") SecureStore.setItem("inspections", "");
  inspections && inspections.length > 0 ? inspections.forEach(t => storeInspection(t)) : console.log("No inspections found in the array")
}