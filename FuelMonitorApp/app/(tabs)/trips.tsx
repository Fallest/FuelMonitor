import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { Colors } from "@customTypes/Colors";
import { SafeAreaView } from "react-native-safe-area-context";
import Listing from "@components/listings/Listing";
import { TripListingElement } from "@components/trips/TripListingElement";

export default function TripsScreen() {
  return (
    <SafeAreaView style={styles.areaView}>
      <ThemedText style={styles.pageTitle}>Trips</ThemedText>

      <Listing
        dataType="trips"
        keyExtractor="id"
        renderItem={({ item }) => <TripListingElement item={item} />}
      />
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
