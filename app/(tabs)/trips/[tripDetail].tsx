import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@customTypes/Colors";
import { Button, Divider, IconButton, Menu, PaperProvider, TextInput } from "react-native-paper";
import { useLocalSearchParams } from "expo-router";
import { getData } from "@helpers/dataController";
import { ThemedView } from "@components/ThemedView";
import { Trip } from "@customTypes/types";
import { useState } from "react";

export default function TripDetailScreen() {
  const { tripDetail } = useLocalSearchParams();
  const [trafficConditionsMenuVisible, setTrafficConditionsMenuVisible] = useState(false);

  const trip: Trip | undefined = getData("trips")?.find((t: any) => t.id == tripDetail);

  return (
    <PaperProvider>
      <SafeAreaView style={styles.areaView}>
        <ThemedView style={styles.container}>
          <TextInput
            label="Origin"
            value={trip?.tripFrom || ''}
            editable={true}
          />
          <TextInput
            label="Destiny"
            value={trip?.tripTo || ''}
            editable={true}
          />
          <TextInput
            label="Route"
            value={trip?.route || ''}
            editable={true}
          />
          <Divider style={{ marginVertical: 20 }} />
          <TextInput
            label="Vehicle"
            value={trip?.vehicleId || ''}
            editable={true}
          />
          <TextInput
            label="Distance"
            inputMode="numeric"
            value={trip?.distance.toString() || ''}
            editable={true}
            right={<TextInput.Affix text="km" />}
          />
          <TextInput
            label="Time"
            inputMode="numeric"
            value={trip?.time.toString() || ''}
            editable={true}
            right={<TextInput.Affix text="min" />}
          />
          <Divider style={{ marginVertical: 20 }} />
          <TextInput
            label="Fuel Remaining"
            inputMode="numeric"
            value={((trip?.fuelRemaining || 0) * 100).toString() || ''}
            editable={true}
            right={<TextInput.Affix text="%" />}
          />

          <TextInput
            label="Driving style"
            value={trip?.driving || ''}
            editable={true}
            onPress={() => setTrafficConditionsMenuVisible(true)}
          />

          <TextInput
            label="Traffic Conditions"
            value={trip?.trafficConditions || ''}
            editable={true}
          />
          <TextInput
            label="Load"
            value={trip?.load || ''}
            editable={true}
            right={<TextInput.Affix text="kg" />}
          />
          <Divider style={{ marginVertical: 20 }} />
          <TextInput
            label="Notes"
            value={trip?.notes || ''}
            editable={true}
            multiline={true}
            numberOfLines={4}
          />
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
