import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet } from "react-native";

import ParallaxScrollView from "@components/ParallaxScrollView";
import { ThemedText } from "@components/ThemedText";
import PlacesListing from "@components/places/PlaceListing";

export default function PlacesMainScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <Ionicons size={310} name="location" style={styles.headerImage} />
      }
    >
      <ThemedText type="title">Places</ThemedText>
      <PlacesListing />
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  }
});
