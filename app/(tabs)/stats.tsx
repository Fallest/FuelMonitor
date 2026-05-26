import { StyleSheet } from "react-native";

import Listing, { ListingOrderByType } from "@components/listings/Listing";
import { TripStatListingElement } from "@components/stats/TripStatListingElement";
import { ThemedText } from "@components/ThemedText";
import { Colors } from "@customTypes/Colors";
import { useEffect, useState } from "react";
import { ActivityIndicator, FAB, PaperProvider, Portal } from 'react-native-paper';
import { SafeAreaView } from "react-native-safe-area-context";

export default function StatsScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [orderByCollapsibleOpen, setOrderByCollapsibleOpen] = useState(false);
  const [searchCollapsibleOpen, setSearchCollapsibleOpen] = useState(false);
  const [orderBy, setOrderBy] = useState<ListingOrderByType>({
    key: "timesTraveled",
    direction: "desc"
  });

  useEffect(() => {
    setIsLoading(false);
  }, []);

  return (
    <PaperProvider>
      <SafeAreaView style={styles.areaView}>
        <ThemedText style={styles.pageTitle}>Stats</ThemedText>
        {orderBy && (
          <ThemedText style={styles.orderByLabel}>
            Ordered by: {orderBy.key} ({orderBy.direction})
          </ThemedText>
        )}

        {isLoading && <ActivityIndicator size="large" color={Colors.dark.icon} />}

        <Portal>
          <FAB.Group
            open={searchCollapsibleOpen}
            visible={!orderByCollapsibleOpen}
            backdropColor="transparent"
            icon={searchCollapsibleOpen ? 'chevron-down' : 'magnify'}
            fabStyle={styles.borderedButton}
            label={searchCollapsibleOpen ? "Search" : undefined}
            actions={[
              {
                icon: 'ray-start',
                label: 'By Origin',
                containerStyle: styles.borderedButton,
                labelStyle: { color: Colors.dark.background },
                style: styles.borderedButton,
                onPress: () => console.log('Pressed add'),
              },
              {
                icon: 'ray-end',
                label: 'By Destiny',
                containerStyle: styles.borderedButton,
                labelStyle: { color: Colors.dark.background },
                style: styles.borderedButton,
                onPress: () => console.log('Pressed star'),

              },
              {
                icon: 'routes',
                label: 'By Route',
                containerStyle: styles.borderedButton,
                labelStyle: { color: Colors.dark.background },
                style: styles.borderedButton,
                onPress: () => console.log('Pressed email'),
              },
              {
                icon: 'car',
                label: 'By Vehicle',
                containerStyle: styles.borderedButton,
                labelStyle: { color: Colors.dark.background },
                style: styles.borderedButton,
                onPress: () => console.log('Pressed notifications'),
              },
            ]}
            onStateChange={({ open }) => setSearchCollapsibleOpen(open)}
          />

          <FAB.Group
            open={orderByCollapsibleOpen}
            style={{ position: "absolute", bottom: "10%" }}
            visible={!searchCollapsibleOpen}
            backdropColor="transparent"
            icon={orderByCollapsibleOpen ? 'chevron-down' : 'order-alphabetical-ascending'}
            fabStyle={styles.borderedButton}
            label={orderByCollapsibleOpen ? "Order by" : undefined}
            actions={[
              {
                icon: 'map-marker-distance',
                label: `By Avg Distance ${orderBy.key === "distance" ? (orderBy.direction === "desc" ? "(desc)" : "(asc)") : ""}`,
                containerStyle: styles.borderedButton,
                labelStyle: { color: orderBy.key === "distance" ? Colors.dark.background : Colors.dark.tabIconDefault },
                style: styles.borderedButton,
                onPress: () => setOrderBy({ key: "distance", direction: orderBy.key === "distance" && orderBy.direction === "desc" ? "asc" : "desc" }),
              },
              {
                icon: 'counter',
                label: `By Times traveled ${orderBy.key === "timesTraveled" ? (orderBy.direction === "desc" ? "(desc)" : "(asc)") : ""}`,
                containerStyle: styles.borderedButton,
                labelStyle: { color: orderBy.key === "timesTraveled" ? Colors.dark.background : Colors.dark.tabIconDefault },
                style: styles.borderedButton,
                onPress: () => setOrderBy({ key: "timesTraveled", direction: orderBy.key === "timesTraveled" && orderBy.direction === "desc" ? "asc" : "desc" }),

              },
              {
                icon: 'currency-eur',
                label: `By Avg Cost ${orderBy.key === "avgCost" ? (orderBy.direction === "desc" ? "(desc)" : "(asc)") : ""}`,
                containerStyle: styles.borderedButton,
                labelStyle: { color: orderBy.key === "avgCost" ? Colors.dark.background : Colors.dark.tabIconDefault },
                style: styles.borderedButton,
                onPress: () => setOrderBy({ key: "avgCost", direction: orderBy.key === "avgCost" && orderBy.direction === "desc" ? "asc" : "desc" }),
              },
              {
                icon: 'timer',
                label: `By Avg Time ${orderBy.key === "avgTime" ? (orderBy.direction === "desc" ? "(desc)" : "(asc)") : ""}`,
                containerStyle: styles.borderedButton,
                labelStyle: { color: orderBy.key === "avgTime" ? Colors.dark.background : Colors.dark.tabIconDefault },
                style: styles.borderedButton,
                onPress: () => setOrderBy({ key: "avgTime", direction: orderBy.key === "avgTime" && orderBy.direction === "desc" ? "asc" : "desc" }),
              },
            ]}
            onStateChange={({ open }) => setOrderByCollapsibleOpen(open)}
          />

        </Portal>

        <Listing
          dataType="stats"
          keyExtractor="id"
          renderItem={({ item }) => <TripStatListingElement item={item} />}
          orderBy={orderBy}
        />
      </SafeAreaView >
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
  textInput: {
    width: "100%",
    backgroundColor: Colors.dark.lighterBackground,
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