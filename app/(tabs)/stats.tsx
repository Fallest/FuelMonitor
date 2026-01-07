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
  const [collapsibleOpen, setCollapsibleOpen] = useState(false);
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

        {isLoading && <ActivityIndicator size="large" color={Colors.dark.icon} />}

        <Portal>
          <FAB.Group
            open={collapsibleOpen}
            visible
            icon={collapsibleOpen ? 'chevron-down' : 'magnify'}
            fabStyle={{ backgroundColor: Colors.dark.button.default }}
            actions={[
              {
                icon: 'ray-start',
                label: 'By Origin',
                containerStyle: { backgroundColor: Colors.dark.button.default },
                labelStyle: { color: Colors.dark.background },
                style: { backgroundColor: Colors.dark.button.default },
                onPress: () => console.log('Pressed add'),
              },
              {
                icon: 'ray-end',
                label: 'By Destiny',
                containerStyle: { backgroundColor: Colors.dark.button.default },
                labelStyle: { color: Colors.dark.background },
                style: { backgroundColor: Colors.dark.button.default },
                onPress: () => console.log('Pressed star'),

              },
              {
                icon: 'routes',
                label: 'By Route',
                containerStyle: { backgroundColor: Colors.dark.button.default },
                labelStyle: { color: Colors.dark.background },
                style: { backgroundColor: Colors.dark.button.default },
                onPress: () => console.log('Pressed email'),
              },
              {
                icon: 'car',
                label: 'By Vehicle',
                containerStyle: { backgroundColor: Colors.dark.button.default },
                labelStyle: { color: Colors.dark.background },
                style: { backgroundColor: Colors.dark.button.default },
                onPress: () => console.log('Pressed notifications'),
              },
            ]}
            onStateChange={({ open }) => setCollapsibleOpen(open)}
            onPress={() => {
              if (collapsibleOpen) {
                // do something if the speed dial is open
              }
            }}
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
  button: {
    borderRadius: 30,
    padding: 15,
    backgroundColor: Colors.dark.button.default,
    position: "absolute",
    top: "90%",
    right: 10,
    width: 50,
    height: 50,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },

  textInput: {
    width: "100%",
    backgroundColor: Colors.dark.lighterBackground,
  }
});