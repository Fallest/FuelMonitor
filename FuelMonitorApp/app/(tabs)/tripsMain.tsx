import { StyleSheet } from "react-native";

import ParallaxScrollView from "@components/ParallaxScrollView";
import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { FontAwesome6 } from "@expo/vector-icons";
import TripListElement from "@components/tripScreen/TripListElement";

export default function TripsMainScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <FontAwesome6
          name="map-location-dot"
          size={310}
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Trips</ThemedText>
        <TripListElement />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -60,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
