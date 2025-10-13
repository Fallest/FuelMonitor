import { ThemedText } from "@components/ThemedText";
import { Trip } from "@customTypes/types";
import { useEffect, useState } from "react";
import { ThemedView } from "../ThemedView";
import { AsyncStorageKeyValues, getData } from "@helpers/dataController";

export default function TripListElement() {
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    async function setup() {
      const result = await getData(AsyncStorageKeyValues.trips);
      console.log(result);
      setTrips(result as Trip[]);
    }
    setup();
  }, []);

  return (
    <ThemedView>
      {trips && trips.map((trip, index) =>
        <ThemedView key={index}>
          <ThemedText>{`${trip.tripFrom.name} - ${trip.tripTo.name}: ${trip.distance}`}</ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );
}

