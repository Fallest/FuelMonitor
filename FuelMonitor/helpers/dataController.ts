import * as SQLite from 'expo-sqlite';
import * as Sharing from 'expo-sharing';
import * as FileSystem from 'expo-file-system';
/**
 * DataController
 */

import { Trip } from "@/constants/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const getData = async (key: string) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch(e) {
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

export async function shareDatabase() {
  await Sharing.shareAsync(
    FileSystem.documentDirectory + 'SQLite/main', 
    {dialogTitle: 'share or copy your DB via'}
  ).catch(error =>{
    console.log(error);
  })
}
