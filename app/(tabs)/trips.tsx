import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { Colors } from "@customTypes/Colors";
import { SafeAreaView } from "react-native-safe-area-context";
import Listing, { ListingOrderByType } from "@components/listings/Listing";
import { TripListingElement } from "@components/trips/TripListingElement";
import { useEffect, useState } from "react";
import { ActivityIndicator, FAB, PaperProvider, Portal, Searchbar } from "react-native-paper";

export default function TripsScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [orderByCollapsibleOpen, setOrderByCollapsibleOpen] = useState(false);
  const [orderBy, setOrderBy] = useState<ListingOrderByType>({
    key: "date",
    direction: "desc"
  });
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <PaperProvider>
      <SafeAreaView style={styles.areaView}>
        <ThemedText style={styles.pageTitle}>Trips</ThemedText>

        {orderBy && (
          <ThemedText style={styles.orderByLabel}>
            Ordered by: {orderBy.key} ({orderBy.direction})
          </ThemedText>
        )}

        <Searchbar
          placeholder="Search"
          onChangeText={(text) => setSearchQuery(text)}
          value={searchQuery}
          style={{ marginBottom: 20, marginTop: 10, zIndex: 1 }}
        />

        {isLoading && <ActivityIndicator size="large" color={Colors.dark.icon} />}

        <Portal>
          <FAB.Group
            visible
            open={orderByCollapsibleOpen}
            backdropColor="transparent"
            icon={orderByCollapsibleOpen ? 'chevron-down' : 'order-alphabetical-ascending'}
            fabStyle={styles.borderedButton}
            label={orderByCollapsibleOpen ? "Order by" : undefined}
            actions={[
              {
                icon: 'map-marker-distance',
                label: `By Distance ${orderBy.key === "distance" ? (orderBy.direction === "desc" ? "(desc)" : "(asc)") : ""}`,
                containerStyle: styles.borderedButton,
                labelStyle: { color: orderBy.key === "distance" ? Colors.dark.background : Colors.dark.tabIconDefault },
                style: styles.borderedButton,
                onPress: () => setOrderBy({ key: "distance", direction: orderBy.key === "distance" && orderBy.direction === "desc" ? "asc" : "desc" }),
              },
              {
                icon: 'timer',
                label: `By Time ${orderBy.key === "time" ? (orderBy.direction === "desc" ? "(desc)" : "(asc)") : ""}`,
                containerStyle: styles.borderedButton,
                labelStyle: { color: orderBy.key === "time" ? Colors.dark.background : Colors.dark.tabIconDefault },
                style: styles.borderedButton,
                onPress: () => setOrderBy({ key: "time", direction: orderBy.key === "time" && orderBy.direction === "desc" ? "asc" : "desc" }),

              },
              {
                icon: 'calendar',
                label: `By Date ${orderBy.key === "date" ? (orderBy.direction === "desc" ? "(desc)" : "(asc)") : ""}`,
                containerStyle: styles.borderedButton,
                labelStyle: { color: orderBy.key === "date" ? Colors.dark.background : Colors.dark.tabIconDefault },
                style: styles.borderedButton,
                onPress: () => setOrderBy({ key: "date", direction: orderBy.key === "date" && orderBy.direction === "desc" ? "asc" : "desc" }),
              },
            ]}
            onStateChange={({ open }) => setOrderByCollapsibleOpen(open)}
          />
        </Portal>

        <Listing
          dataType="trips"
          keyExtractor="id"
          renderItem={({ item }) => <TripListingElement item={item} />}
          orderBy={orderBy}
          filter={searchQuery
            ? {
              operand: "OR", filters: [
                { valueKey: "tripFrom", value: searchQuery },
                { valueKey: "tripTo", value: searchQuery },
                { valueKey: "vehicleId", value: searchQuery },
                { valueKey: "notes", value: searchQuery },
                { valueKey: "route", value: searchQuery },
              ]
            } : undefined}
        />
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  areaView: {
    paddingLeft: 20,
    paddingRight: 20,
  },
  pageTitle: {
    padding: 20,
    fontSize: 40,
    fontStyle: "italic",
    color: Colors.dark.tabIconDefault
  },
  borderedButton: {
    borderWidth: 2,
    borderColor: Colors.dark.lighterBackground,
    backgroundColor: Colors.dark.button.default,
  },
  orderByLabel: {
    fontSize: 14,
    fontStyle: "italic",
    color: Colors.dark.tabIconDefault,
    marginBottom: 10,
    alignSelf: "center"
  }
});
