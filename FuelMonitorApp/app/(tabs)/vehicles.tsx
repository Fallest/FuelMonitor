import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { Colors } from "@customTypes/Colors";
import { SafeAreaView } from "react-native-safe-area-context";
import { VehicleListingElement } from "@components/vehicles/VehicleListingElement";
import Listing from "@components/listings/Listing";

export default function VehiclesScreen() {
  return (
    <SafeAreaView style={styles.areaView}>
      <ThemedText style={styles.pageTitle}>Vehicles</ThemedText>

      <Listing
        dataType="vehicles"
        keyExtractor="id"
        renderItem={({ item }) => <VehicleListingElement item={item} />}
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
