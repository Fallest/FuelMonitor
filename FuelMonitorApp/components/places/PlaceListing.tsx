import { Place } from "@customTypes/types";
import { StorageKeyValues, getData } from "@helpers/dataController";
import { List } from "@mui/material";
import { useEffect, useState } from "react";
import PlacesListingElement from "./PlaceListingElement";
import { StyleSheet } from "react-native";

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
    <List disablePadding>
      {places && places.map((place, index) =>
        <PlacesListingElement place={place} index={index} />
      )}
    </List>
  );
}

