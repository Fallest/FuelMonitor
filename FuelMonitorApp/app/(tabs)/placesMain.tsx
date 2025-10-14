import { StyleSheet } from "react-native";

import PlacesListing from "@components/places/PlaceListing";
import { ThemedText } from "@components/ThemedText";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@customTypes/Colors";

export default function PlacesMainScreen() {
  return (
    <SafeAreaView style={styles.areaView}>
      <ThemedText style={styles.pageTitle}>Places</ThemedText>
      <PlacesListing />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  areaView: {
    padding: 20
  },
  pageTitle: {
    padding: 20,
    fontSize: 40,
    fontStyle: "italic",
    color: Colors.dark.tabIconDefault
  }
});
