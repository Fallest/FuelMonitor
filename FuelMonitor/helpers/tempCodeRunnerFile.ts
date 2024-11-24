import * as fs from 'fs';
import * as csv from 'csv-parser';

/**
 * Helps translate csv into JSON to be used in the application.
 */

const jsonImportFile = '/home/fallest/Documents/GitHub/FuelMonitor/FuelMonitor/data/db.json';

function readJsonImportFile(importFile: string) {
  const jsonData = fs.readFileSync(importFile, 'utf8');
  const data = JSON.parse(jsonData);
  console.log(data["trips"]);
  return data;
}


readJsonImportFile(jsonImportFile);