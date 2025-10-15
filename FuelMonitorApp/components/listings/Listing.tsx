import { Inspection, Place, Refuel, Trip, TripStats, Vehicle } from "@customTypes/types";
import { StorageKeyValuesT, getData } from "@helpers/dataController";
import { useEffect, useState } from "react";
import { FlatList, ListRenderItem } from "react-native";

type FilterType = { filters: Array<{ key: string, value: string | number }>, operand: "AND" | "OR" }

type ListingProps = {
  dataType: StorageKeyValuesT;
  keyExtractor: "id" | "name" | "licensePlate" | "index";
  renderItem: ListRenderItem<any>;
  filter?: FilterType;
}

function FilterData(filterObj: FilterType, data: any[]) {
  let result: any[];

  if (filterObj.operand == "OR") {
    filterObj.filters.forEach(filter => {
      result.concat(data.filter(item => item[filter.key] == filter.value))
    })
    return result;
  }

  if (filterObj.operand == "AND") {
    data.forEach(item => {
      let isValid = true;
      filterObj.filters.forEach(filter => {
        if (item[filter.key] != filter.value) isValid = false;
      })
      if (isValid) result.push(item);
    })
  }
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
  }, []);

  return (
    <FlatList
      data={items as any}
      renderItem={props.renderItem}
      keyExtractor={(item, index) => item[props.keyExtractor] || index.toString()}
    />
  );
}

