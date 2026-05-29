import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { Colors } from "@customTypes/Colors";
import { Place } from "@customTypes/types";
import { StyleSheet } from "react-native";

type PlacesDetailsElementProps = {
  place: Place;
}

export default function PlacesDetails(props: PlacesDetailsElementProps) {
  return (
    <ThemedView style={styles.listItem}>
      <ThemedText type="title">{props.place.name}</ThemedText>
      <ThemedText type="subtitle">{`${props.place.latitude || 'N/A'}, ${props.place.longitude || 'N/A'}${props.place.zoom ? ', z' + props.place.zoom : ''}`}</ThemedText>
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