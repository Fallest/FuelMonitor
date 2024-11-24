import { StyleSheet } from "react-native";

import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { FontAwesome6 } from "@expo/vector-icons";
import { RectButton } from "react-native-gesture-handler";
import { createDataBaseTables, importData } from "@/helpers/importHelper";

export default function TripsMainScreen() {
  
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
        <RectButton
          onPress={() => {
            createDataBaseTables().then(() => console.log("Tables created")).catch((error) => console.error(error));
          }}
          style={{
            backgroundColor: "#D0D0D0",
            padding: 8,
            borderRadius: 8,
            cursor: "pointer",
          }} 
        ><FontAwesome6 name="file-import" size={18}>Importar</FontAwesome6></RectButton>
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
