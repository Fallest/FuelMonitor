import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { Colors } from "@customTypes/Colors";
import { SafeAreaView } from "react-native-safe-area-context";
import Listing from "@components/listings/Listing";
import { RefuelListingElement } from "@components/refuels/RefuelListingElement";
import { PaperProvider, Searchbar } from "react-native-paper";
import { useState } from "react";

export default function RefuelsScreen() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <PaperProvider>
      <SafeAreaView style={styles.areaView}>
        <ThemedText style={styles.pageTitle}>Refuels</ThemedText>

        <Searchbar
          placeholder="Search"
          onChangeText={(text) => setSearchQuery(text)}
          value={searchQuery}
          style={{ marginBottom: 20, marginTop: 10, zIndex: 1 }}
        />

        <Listing
          dataType="refuels"
          keyExtractor="id"
          renderItem={({ item }) => <RefuelListingElement item={item} />}
          orderBy={{ key: "date", direction: "desc" }}
          filter={searchQuery ? { operand: "OR", filters: [{ valueKey: "date", value: searchQuery }] } : undefined}
        />
      </SafeAreaView>
    </PaperProvider>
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
