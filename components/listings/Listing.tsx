import { Colors } from "@customTypes/Colors";
import { Inspection, Place, Refuel, Trip, TripStats, Vehicle } from "@customTypes/types";
import { StorageKeyValuesT, getData } from "@helpers/dataController";
import { useEffect, useState } from "react";
import { FlatList, ListRenderItem } from "react-native";
import { ActivityIndicator } from "react-native-paper";

export type ListingFilterType = { filters: Array<{ valueKey: string, value: string | number }>, operand: "AND" | "OR" }

export type ListingOrderByType = { key: string, direction: "asc" | "desc" }


type ListingProps = {
  dataType: StorageKeyValuesT;
  keyExtractor: "id" | "name" | "licensePlate" | "index";
  renderItem: ListRenderItem<any>;
  filter?: ListingFilterType;
  orderBy?: ListingOrderByType;
}

function FilterData(filterObj: ListingFilterType, data: any[]) {
  let result: any[] = [];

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

function OrderData(data: any[], orderBy: ListingOrderByType) {
  return data.sort((a, b) => {
    const valueA = a[orderBy.key];
    const valueB = b[orderBy.key];
    if (valueA < valueB) return orderBy.direction === "asc" ? -1 : 1;
    if (valueA > valueB) return orderBy.direction === "asc" ? 1 : -1;
    return 0;
  });
}


export default function Listing(props: ListingProps) {
  const [items, setItems] = useState<Place[] | TripStats[] | Vehicle[] | Trip[] | Refuel[] | Inspection[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 300);
  }, [props.filter, props.orderBy]);

  useEffect(() => {
    async function setup() {
      let result = await getData(props.dataType);

      if (props.filter) {
        result = FilterData(props.filter, result);
      }
      if (props.orderBy) {
        result = OrderData(result, props.orderBy);
      }

      setItems(result);
    }
    setup();
  }, [props.filter, props.orderBy]);

  return isLoading ? <ActivityIndicator size="large" color={Colors.dark.icon} /> : (
    <FlatList
      key={`listing-${props.dataType}`}
      data={items as any}
      renderItem={props.renderItem}
      keyExtractor={(item, index) => item[props.keyExtractor] || index.toString()}
    />
  );
}

