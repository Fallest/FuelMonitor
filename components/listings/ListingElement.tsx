import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { Colors } from "@customTypes/Colors";
import { Inspection, Place, Refuel, Trip, TripStats, Vehicle } from "@customTypes/types";
import { StyleSheet } from "react-native";

type ListingElementProps = {
  item: Place | TripStats | Vehicle | Trip | Refuel | Inspection;
}

export default function ListingElement(props: ListingElementProps) {
  return (
    <ThemedView
      style={styles.listItem}>
      <ThemedText type="title">Test</ThemedText>
    </ThemedView >
  );
}

const styles = StyleSheet.create({
  listItem: {
    flexDirection: "column",
    alignItems: "flex-start",
    backgroundColor: Colors.dark.lightBackground,
    borderRadius: 10,
    padding: 10,
    marginBottom: 5
  }
});