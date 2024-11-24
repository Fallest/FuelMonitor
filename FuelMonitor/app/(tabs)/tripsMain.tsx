import { StyleSheet } from "react-native";

import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { FontAwesome6 } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { storeTrip } from "@/helpers/dataController";
import { ODrivingType, OFuelType, OTrafficConditions, OVehicleType } from "@/constants/types";

export default function TripsMainScreen() {
  let trip = {
      "id": 1,
      "from": {
        "name": "Taller",
        "latitude": 37.42008,
        "longitude": -6.14901,
        "zoom": 18
      },
      "to": {
        "name": "Casa Will y Fran",
        "latitude": 37.39687,
        "longitude": -6.14435,
        "zoom": 19
      },
      "route": "",
      "notes": "",
      "distance": 3.5,
      "time": 5,
      "date": "02/07/2024",
      "fuelRemaining": 0.375,
      "driving": ODrivingType.PASSIVE,
      "trafficConditions": OTrafficConditions.NO_TRAFFIC,
      "load": "",
      "vehicle": {
        "licensePlate": "1391KCH",
        "model": "Symphony SR 125",
        "odometer": 35998,
        "type": OVehicleType.MOTORCYCLE,
        "fuelType": OFuelType.GASOLINE,
        "vin": "WBAHN0C54AC000000"
      }
    };
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <FontAwesome6
          name="map-location-dot"
          size={310}
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Trips</ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -60,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
