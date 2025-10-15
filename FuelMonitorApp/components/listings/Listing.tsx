import { Inspection, Place, Refuel, Trip, TripStats, Vehicle } from "@customTypes/types";
import { StorageKeyValuesT, getData } from "@helpers/dataController";
import { useEffect, useState } from "react";
import { FlatList, ListRenderItem } from "react-native";
import ListingElement from "./ListingElement";

type ListingProps = {
  dataType: StorageKeyValuesT;
  keyExtractor: "id" | "name" | "licensePlate" | "index";
  renderItem: ListRenderItem<any>;
}

export default function Listing(props: ListingProps) {
  const [items, setItems] = useState<Place[] | TripStats[] | Vehicle[] | Trip[] | Refuel[] | Inspection[]>([]);

  useEffect(() => {
    async function setup() {
      const result = await getData(props.dataType);
      setItems(result);
    }
    setup();
  }, []);

  return (
    <FlatList
      data={items as any}
      renderItem={props.renderItem}
      keyExtractor={(item, index) => item[props.keyExtractor] || index.toString()}
    />
  );
}

