import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@customTypes/Colors";
import { Divider, PaperProvider, TextInput } from "react-native-paper";
import { useLocalSearchParams } from "expo-router";
import { getData } from "@helpers/dataController";
import { ThemedView } from "@components/ThemedView";
import { Place, Trip } from "@customTypes/types";
import { TripListingElement } from "@components/trips/TripListingElement";
import { FlatList } from "react-native";

export default function PlaceDetailScreen() {
  const { placeDetail } = useLocalSearchParams();

  const place: Place | undefined = getData("places")?.find((pl: any) => pl.id == placeDetail);
  const lastTrips = (getData("trips") as Trip[])
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .filter(trip => trip.tripFrom === place?.name || trip.tripTo === place?.name)
    .slice(0, 3);

  return (
    <PaperProvider>
      <SafeAreaView style={styles.areaView}>
        <ThemedView style={styles.container}>
          <TextInput
            label="Name"
            value={place?.name || 'N/A'}
            editable={true}
          />
          <Divider style={{ marginVertical: 10 }} />
          <TextInput
            label="Latitude"
            value={place?.latitude?.toString() || 'N/A'}
          />
          <TextInput
            label="Longitude"
            value={place?.longitude?.toString() || 'N/A'}
          />
          <TextInput
            label="Zoom"
            value={place?.zoom?.toString() || 'N/A'}
          />
          <Divider style={{ marginVertical: 20 }} />

          <ThemedText style={{ padding: 20 }} type="title">Recent trips</ThemedText>

          {lastTrips.length > 0 ?
            (<FlatList
              data={lastTrips as any}
              renderItem={({ item }) => <TripListingElement item={item} showOnlyTitle={true} />}
              keyExtractor={(item, index) => item["id"] || index.toString()}
            />
            ) : (
              <ThemedText style={{ padding: 20 }} type="subtitle">No trips recorded with this place yet.</ThemedText>
            )}

        </ThemedView>
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  areaView: {
    padding: 20,
    paddingBottom: 0,
    height: "100%"
  },
  pageTitle: {
    padding: 20,
    fontSize: 40,
    fontStyle: "italic",
    color: Colors.dark.tabIconDefault,
    lineHeight: 50
  },
  container: {
    height: "100%",
    borderRadius: 10,
    padding: 10,
  }
});
