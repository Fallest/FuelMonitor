import * as SQLite from 'expo-sqlite';
import { ImportObject } from '@/constants/types';
import * as fs from 'fs';
import * as csv from 'csv-parser';
import { Trip } from '../constants/types';

/**
 * Helps translate csv into JSON to be used in the application.
 */

const csvFile = '/home/fallest/Documents/GitHub/FuelMonitor/FuelMonitor/data/import/trips.csv';
const jsonFile = '/home/fallest/Documents/GitHub/FuelMonitor/FuelMonitor/data/result.json';
const jsonImportFile = '/home/fallest/Documents/GitHub/FuelMonitor/FuelMonitor/data/db.json';

function readCsv(csvFile: string) {
  fs.createReadStream(csvFile)
  .pipe(csv.default())
  .on('data', (row) => {
    const el = {
      from: row.from,
      to: row.to,
      route: row.route,
      notes: row.notes,
      distance: row.distance,
      time: row.time,
      date: row.date,
      fuelRemaining: row.gasLvl,
      driving: row.drivingType,
      trafficConditions: row.traffic,
      load: row.load,
      vehicle: "01",
    };
    const jsonData = JSON.stringify(el, null, 4);
    fs.appendFileSync(jsonFile, jsonData + ',\n');
  })
  .on('end', () => {
    console.log('CSV file has been converted to JSON');
  });
}

/**
 * Reads a JSON file and returns the data, formated in an object
 */
function readJsonImportFile(importFile: string): ImportObject {
  const jsonData = fs.readFileSync(importFile, 'utf8');
  const data = JSON.parse(jsonData);

  const trips = data["trips"];
  const stats = data["stats"];
  const refuels = data["refuels"];
  const inspections = data["inspections"];
  const repairs = data["repairs"];
  const places = data["places"];
  const vehicles = data["vehicles"];

  return {
    trips,
    stats,
    refuels,
    inspections,
    repairs,
    places,
    vehicles,
  };
}

async function createDataBaseTables() {
  const db = await SQLite.openDatabaseAsync('fuelMonitor');

  await db.execAsync(`
  PRAGMA journal_mode = WAL;
 
  CREATE TABLE IF NOT EXISTS vehicles (
    licensePlate TEXT PRIMARY KEY NOT NULL,
    model TEXT NOT NULL,
    odometer INTEGER NOT NULL,
    type TEXT NOT NULL,
    fuelType TEXT NOT NULL,
    vin TEXT
  );
   
  CREATE TABLE IF NOT EXISTS trips (
    id INTEGER PRIMARY KEY NOT NULL, 
    vehicle TEXT NOT NULL
    from TEXT NOT NULL,
    to TEXT NOT NULL,
    distance INTEGER NOT NULL,
    time INTEGER NOT NULL,
    date TEXT NOT NULL,
    fuelRemaining REAL NOT NULL,
    driving TEXT NOT NULL,
    trafficConditions TEXT NOT NULL,
    route TEXT,
    notes TEXT,
    load TEXT
  );

  CREATE TABLE IF NOT EXISTS places (
    id INTEGER PRIMARY KEY NOT NULL, 
    name TEXT NOT NULL,
    latitude TEXT,
    longitude TEXT,
    zoom INTEGER
  );

  CREATE TABLE IF NOT EXISTS refuels (
    id INTEGER PRIMARY KEY NOT NULL, 
    date TEXT NOT NULL,
    cost REAL NOT NULL,
    liters REAL NOT NULL,
    fuelRemaining REAL NOT NULL,
    totalKmsAtRefuel INTEGER NOT NULL,
    vehicle TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS inspections (
    id INTEGER PRIMARY KEY NOT NULL, 
    date TEXT NOT NULL,
    vehicle TEXT NOT NULL
    notes TEXT,
  );

  CREATE TABLE IF NOT EXISTS repairs (
    id INTEGER PRIMARY KEY NOT NULL, 
    date TEXT NOT NULL,
    cost REAL NOT NULL,
    totalKmsAtRepair INTEGER NOT NULL,
    vehicle TEXT NOT NULL
    notes TEXT,
  );
  
  `);
}

async function insertImportIntoDB(importObject: ImportObject) {
  const trips = importObject.trips;
  const stats = importObject.stats;
  const refuels = importObject.refuels;
  const inspections = importObject.inspections;
  const repairs = importObject.repairs;
  const places = importObject.places;
  const vehicles = importObject.vehicles;

  const db = await SQLite.openDatabaseAsync('fuelMonitor');

  const statement = await db.prepareAsync(
    'INSERT INTO trips (id, vehicle, from, to, distance, time, date, fuelRemaining, driving, trafficConditions, route, notes, load) VALUES ($id, $vehicle, $from, $to, $distance, $time, $date, $fuelRemaining, $driving, $trafficConditions, $route, $notes, $load)'
  );

  trips?.forEach((trip: Trip) => {
    statement.executeAsync({
      $id: trip.id,
      $vehicle: trip.vehicle,
      $from: trip.from.name,
      $to: trip.to.name,
      $distance: trip.distance,
      $time: trip.time,
      $date: trip.date,
      $fuelRemaining: trip.fuelRemaining,
      $driving: trip.driving,
      $trafficConditions: trip.trafficConditions,
      $route: trip.route,
      $notes: trip.notes,
      $load: trip.load,
    });
  })

}

readJsonImportFile(jsonImportFile);