import { ThemedText } from "@components/ThemedText";
import { Place, Trip } from "@constants/types";
import { useEffect, useState } from "react";
import { ThemedView } from "../ThemedView";
import { GestureHandlerRootView, RectButton } from "react-native-gesture-handler";
import { reloadAppAsync } from "expo";
import { AsyncStorageKeyValues, getData } from "@helpers/dataController";

export default function PlaceListElement() {
  const [places, setPlaces] = useState<Place[]>([]);

  useEffect(() => {
    async function setup() {
      const result = await getData(AsyncStorageKeyValues.places);
      setPlaces(result as Place[]);
    }
    setup();
  }, []);

  return (
    <ThemedView>
      <GestureHandlerRootView>
        <RectButton onPress={() => reloadAppAsync()}>
          <ThemedText type="default">Reload</ThemedText>
        </RectButton>
      </GestureHandlerRootView>
      {places && places.map((place, index) =>
        <ThemedView key={index}>
          <ThemedText>{`${place.name} - ${place.latitude}, ${place.longitude} z${place.zoom}`}</ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );
}

