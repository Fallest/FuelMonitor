import { Place } from "@customTypes/types";
import { StorageKeyValues, getData } from "@helpers/dataController";
import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import PlacesListingElement from "./PlaceListingElement";

export default function PlacesListing() {
  const [places, setPlaces] = useState<Place[]>([]);

  useEffect(() => {
    async function setup() {
      const result = await getData(StorageKeyValues.places);
      setPlaces(result as Place[]);
    }
    setup();
  }, []);

  return (
    <FlatList
      data={places}
      renderItem={({ item }) => <PlacesListingElement place={item} />}
      keyExtractor={(place) => place.name}
    />
  );
}

