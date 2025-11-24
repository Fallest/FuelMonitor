import { Colors } from "@customTypes/Colors";
import { TrafficConditions } from "@customTypes/types";

export const numberToStopwatch = (time: number) => {
  const hours = Math.floor((time / 60) % 10)
  const minutes = Math.floor((time % 60))
  const seconds = Math.floor((time % 1) * 60)

  const hh = hours > 0 ? hours.toString() + "h" : "";
  const mm = minutes > 0 ? minutes.toString() + "'" : "";
  const ss = seconds > 0 ? seconds.toString() + '"' : "";

  return [hh, mm, ss].join(" ").trim();
}

export const trafficColorMatch = (trafficCond: TrafficConditions) => {
  if (trafficCond == "DENSE_TRAFFIC") return Colors.dark.critical;
  if (trafficCond == "HIGH_TRAFFIC") return Colors.dark.error;
  if (trafficCond == "LOW_TRAFFIC") return Colors.dark.warning;
  return Colors.dark.success;
}

export const fuelLevelColorMatch = (fuelLevel: number) => {
  if (fuelLevel <= 0.15) return Colors.dark.critical;
  if (fuelLevel <= 0.25) return Colors.dark.error;
  if (fuelLevel <= 0.5) return Colors.dark.warning;
  return Colors.dark.success;
}