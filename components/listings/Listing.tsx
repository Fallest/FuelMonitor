import { Inspection, Place, Refuel, Trip, TripStats, Vehicle } from "@customTypes/types";
import { StorageKeyValuesT, getData } from "@helpers/dataController";
import { useEffect, useState } from "react";
import { FlatList, ListRenderItem } from "react-native";

export type ListingFilterType = { filters: Array<{ valueKey: string, value: string | number }>, operand: "AND" | "OR" }

type ListingProps = {
  dataType: StorageKeyValuesT;
  keyExtractor: "id" | "name" | "licensePlate" | "index";
  renderItem: ListRenderItem<any>;
  filter?: ListingFilterType;
}

function FilterData(filterObj: ListingFilterType, data: any[]) {
  let result = [];

  if (filterObj.operand == "OR") {
    filterObj.filters.forEach(filter => {
      if (filter.value.toString() == "") result = result.concat(data);
      else result = result.concat(data.filter(item => (item[filter.valueKey] as string)?.includes(filter.value.toString())))
    })
    return Array.from(new Set(result));
  }

  if (filterObj.operand == "AND") {
    data.forEach(item => {
      let isValid = true;
      filterObj.filters.forEach(filter => {
        if (filter.value.toString() == "") return;
        if (!(item[filter.valueKey] as string)?.includes(filter.value.toString())) isValid = false;
      })
      if (isValid) result.push(item);
    })
  }
  return result;
}

export default function Listing(props: ListingProps) {
  const [items, setItems] = useState<Place[] | TripStats[] | Vehicle[] | Trip[] | Refuel[] | Inspection[]>([]);

  useEffect(() => {
    async function setup() {
      let result = await getData(props.dataType);

      if (props.filter) {
        result = FilterData(props.filter, result);
      }

      setItems(result);
    }
    setup();
  }, [props.filter]);

  return (
    <FlatList
      data={items as any}
      renderItem={props.renderItem}
      keyExtractor={(item, index) => item[props.keyExtractor] || index.toString()}
    />
  );
}

