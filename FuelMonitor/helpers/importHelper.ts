import * as SQLite from 'expo-sqlite';
import { ImportObject, Inspection, Place, Refuel, Repair, Vehicle } from '@/constants/types';
import * as FileSystem from 'expo-file-system';
import * as csv from 'csv-parser';
import { Trip } from '../constants/types';

/**
 * Helps translate csv into JSON to be used in the application.
 */

const csvFile = '/home/fallest/Documents/GitHub/FuelMonitor/FuelMonitor/data/import/trips.csv';
const jsonFile = '/home/fallest/Documents/GitHub/FuelMonitor/FuelMonitor/data/result.json';
const jsonImportFile = 'data/db.json';

/* function readCsv(csvFile: string) {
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
} */

/**
 * Reads a JSON file and returns the data, formated in an object
 */
async function readJsonImportFile(importFile: string): Promise<ImportObject> {
  const jsonData = await FileSystem.readAsStringAsync(importFile , {encoding: 'utf8'});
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

export function createDataBaseTables() {

  const db = SQLite.openDatabaseSync('fuelMonitor.db');
  db.execSync(`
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
    vehicle TEXT NOT NULL,
    tripFrom TEXT NOT NULL,
    tripTo TEXT NOT NULL,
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
    vehicle TEXT NOT NULL,
    notes TEXT
  );

  CREATE TABLE IF NOT EXISTS repairs (
    id INTEGER PRIMARY KEY NOT NULL, 
    date TEXT NOT NULL,
    cost REAL NOT NULL,
    totalKmsAtRepair INTEGER NOT NULL,
    vehicle TEXT NOT NULL,
    notes TEXT
  );
  
  `);

  db.closeSync();
}

export function dropTables() {
  const db = SQLite.openDatabaseSync('fuelMonitor.db');
  db.execSync(`
  DROP TABLE IF EXISTS vehicles;
  DROP TABLE IF EXISTS trips;
  DROP TABLE IF EXISTS places;
  DROP TABLE IF EXISTS refuels;
  DROP TABLE IF EXISTS inspections;
  DROP TABLE IF EXISTS repairs;
  `);
  db.closeSync();
}

async function insertImportIntoDB(importObject: ImportObject) {
  const trips = importObject.trips;
  const stats = importObject.stats;
  const refuels = importObject.refuels;
  const inspections = importObject.inspections;
  const repairs = importObject.repairs;
  const places = importObject.places;
  const vehicles = importObject.vehicles;

  const db = SQLite.openDatabaseSync('fuelMonitor');

  trips && insertTripsIntoDB(db, trips);
  console.log("Trips added");
  refuels && insertRefuelsIntoDB(db, refuels);
  console.log("Refuels added");
  inspections && insertInspectionsIntoDB(db, inspections);
  console.log("Inspections added");
  repairs && insertRepairsIntoDB(db, repairs);
  console.log("Repairs added");
  places && insertPlacesIntoDB(db, places);
  console.log("Places added");
  vehicles && insertVehiclesIntoDB(db, vehicles);
  console.log("Vehicles added");

  db.closeSync();
}

function insertTripsIntoDB(db: SQLite.SQLiteDatabase, trips: Trip[]) {
  trips?.forEach((trip: Trip) => {
    db.runSync(
      'INSERT INTO trips (id, vehicle, tripFrom, tripTo, distance, time, date, fuelRemaining, driving, trafficConditions, route, notes, load) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', 
      trip.id,
      trip.vehicle.licensePlate,
      trip.tripFrom.name,
      trip.tripTo.name,
      trip.distance,
      trip.time,
      trip.date,
      trip.fuelRemaining,
      trip.driving,
      trip.trafficConditions,
      trip.route || '',
      trip.notes || '',
      trip.load || '',
    );
  })
}

function insertRefuelsIntoDB(db: SQLite.SQLiteDatabase, refuels: Refuel[]) {
  refuels?.forEach((refuel: Refuel) => {
    db.runSync(
      'INSERT INTO refuels (date, cost, liters, fuelRemaining, totalKmsAtRefuel, vehicle) VALUES (?, ?, ?, ?, ?, ?)',
      refuel.date,
      refuel.cost,
      refuel.liters,
      refuel.fuelRemaining,
      refuel.totalKmsAtRefuel,
      refuel.vehicle.licensePlate,
    );
  })
}

function insertVehiclesIntoDB(db: SQLite.SQLiteDatabase, vehicles: Vehicle[]) {
  vehicles?.forEach((vehicle: Vehicle) => {
    db.runSync(
      'INSERT INTO vehicles (licensePlate, model, odometer, type, fuelType, vin) VALUES (?, ?, ?, ?, ?, ?)',
      vehicle.licensePlate,
      vehicle.model,
      vehicle.odometer,
      vehicle.type,
      vehicle.fuelType,
      vehicle.vin || '',
    );
  })
}

function insertInspectionsIntoDB(db: SQLite.SQLiteDatabase, inspections: Inspection[]) {
  inspections?.forEach((inspection: Inspection) => {
    db.runSync(
      'INSERT INTO inspections (date, vehicle, notes) VALUES (?, ?, ?)',
      inspection.date,
      inspection.vehicle.licensePlate,
      inspection.notes || '',
    );
  })
}

function insertRepairsIntoDB(db: SQLite.SQLiteDatabase, repairs: Repair[]) {
  repairs?.forEach((repair: Repair) => {
    db.runSync(
      'INSERT INTO repairs (date, cost, totalKmsAtRepair, vehicle, notes) VALUES (?, ?, ?, ?, ?)',
      repair.date,
      repair.cost,
      repair.totalKmsAtRepair,
      repair.vehicle.licensePlate,
      repair.notes || '',
    );
  })
}

function insertPlacesIntoDB(db: SQLite.SQLiteDatabase, places: Place[]) {
  places?.forEach((place: Place) => {
    db.runSync(
      'INSERT INTO places (name, latitude, longitude, zoom) VALUES (?, ?, ?, ?)',
      place.name,
      place.latitude || '',
      place.longitude || '',
      place.zoom || '',
    );
  })
}

export async function importData(importFileURI: string) {
  dropTables();
  createDataBaseTables();
  let result = await readJsonImportFile(importFileURI)
  insertImportIntoDB(result);
}
