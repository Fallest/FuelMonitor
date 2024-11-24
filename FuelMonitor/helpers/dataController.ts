/**
 * DataController
 */

import { Trip } from "@/constants/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const getData = async (key: string) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    // error reading value
  }
};

export const storeTrip = async (value: Trip) => {
  try {
    let storedTrips = await getData('trips');
    if (!storedTrips) {
      storedTrips = [];
    }
    storedTrips.push(value);
    const jsonValue = JSON.stringify(storedTrips);
    await AsyncStorage.setItem('trips', jsonValue);
  } catch (e) {
    // saving error
  }
};