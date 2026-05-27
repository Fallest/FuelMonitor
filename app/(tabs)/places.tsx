import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@customTypes/Colors";
import { useEffect, useState } from "react";
import { ActivityIndicator, FAB, PaperProvider, Portal, Searchbar } from "react-native-paper";
import Listing from "@components/listings/Listing";
import PlacesListingElement from "@components/places/PlaceListingElement";

export default function PlacesScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <PaperProvider>
      <SafeAreaView style={styles.areaView}>
        <ThemedText style={styles.pageTitle}>Places</ThemedText>

        <Searchbar
          placeholder="Search"
          onChangeText={(text) => setSearchQuery(text)}
          value={searchQuery}
          style={{ marginBottom: 20, marginTop: 10, zIndex: 1 }}
        />

        {isLoading && <ActivityIndicator size="large" color={Colors.dark.icon} />}

        <Portal>
          <FAB
            style={styles.button}
            icon="plus"
            onPress={() => console.log('Pressed')}
          />
        </Portal>

        <Listing
          dataType="places"
          keyExtractor="name"
          renderItem={({ item }) => <PlacesListingElement place={item} />}
          orderBy={{ key: "name", direction: "asc" }}
          filter={searchQuery ? { operand: "OR", filters: [{ valueKey: "name", value: searchQuery }] } : undefined}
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
  },
  button: {
    borderRadius: 30,
    padding: 15,
    backgroundColor: Colors.dark.button.default,
    position: "absolute",
    top: "85%",
    right: 10,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
    borderWidth: 2,
    borderColor: Colors.dark.lighterBackground,
  },
  orderByLabel: {
    fontSize: 14,
    fontStyle: "italic",
    color: Colors.dark.tabIconDefault,
    marginBottom: 10,
    alignSelf: "center"
  }
});
