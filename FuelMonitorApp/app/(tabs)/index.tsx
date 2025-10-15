import { StyleSheet } from "react-native";

import Listing from "@components/listings/Listing";
import { TripStatListingElement } from "@components/stats/TripStatListingElement";
import { ThemedText } from "@components/ThemedText";
import { Colors } from "@customTypes/Colors";
import { SafeAreaView } from "react-native-safe-area-context";

export default function StatsScreen() {
  return (
    <SafeAreaView style={styles.areaView}>
      <ThemedText style={styles.pageTitle}>Stats</ThemedText>
      <Listing dataType="stats" keyExtractor="id" renderItem={({ item }) => <TripStatListingElement item={item} />} />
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
  },
});