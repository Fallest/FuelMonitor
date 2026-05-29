import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { Colors } from "@customTypes/Colors";
import { Place } from "@customTypes/types";
import { useRouter } from "expo-router";
import { StyleSheet } from "react-native";

type PlacesListingElementProps = {
  place: Place;
}

export default function PlacesListingElement(props: PlacesListingElementProps) {
  const router = useRouter();

  return (
    <ThemedView
      style={styles.listItem}
      onTouchEnd={() => router.push(`/places/${props.place.id}`)}
    >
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