import { ThemedText } from "@/components/ThemedText";
import { useSQLiteContext } from "expo-sqlite";
import { Trip } from "@/constants/types";
import { useEffect, useState } from "react";
import { ThemedView } from "../ThemedView";
import { GestureHandlerRootView, RectButton } from "react-native-gesture-handler";
import { reloadAppAsync } from "expo";
import { shareDatabase } from "@/helpers/dataController";

export default function TripListElement() {
  const db = useSQLiteContext();
  const [trips, setTrips] = useState<Trip[]>([]);

  useEffect(() => {
    async function setup() {
      const result = await db.getAllAsync("SELECT * FROM trips");
      console.log(result);
      setTrips(result as Trip[]);
    }
    setup();
  }, []);
  
  return (
    <ThemedView>
      <GestureHandlerRootView>
        <RectButton onPress={() => shareDatabase()}>
          <ThemedText type="default">Share</ThemedText>
        </RectButton>
      </GestureHandlerRootView>
      {trips && trips.map((trip, index) => 
        <ThemedView key={index}>
          <ThemedText>{`${trip.tripFrom.name} - ${trip.tripTo.name}: ${trip.distance}`}</ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );
}

