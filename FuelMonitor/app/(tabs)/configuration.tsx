import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet } from "react-native";
import * as DocumentPicker from 'expo-document-picker';

import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { GestureHandlerRootView, RectButton } from "react-native-gesture-handler";
import { importData } from "@/helpers/importHelper";
import { FontAwesome6 } from "@expo/vector-icons";

export default function VehiclesScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <Ionicons size={310} name="settings" style={styles.headerImage} />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Configuration</ThemedText>
      </ThemedView>
      <ThemedView>
        <GestureHandlerRootView>
          <RectButton
            onPress={async () => {
              let doc = await DocumentPicker.getDocumentAsync({type: "application/json"});
              doc.assets?.[0].uri && importData(doc.assets?.[0].uri).then(() => console.log("Info added")).catch((error) => console.error(error));
            }}
            style={{
              backgroundColor: "#D0D0D0",
              padding: 8,
              borderRadius: 8,
              cursor: "pointer",
              flexDirection: "row",
              alignItems: "center",
              gap: 8              
            }}
          >
            <FontAwesome6 name="file-import" color="#808080" size={20}/>
            <ThemedText type="default" style={{color: "#000000"}}>Import data</ThemedText></RectButton>
        </GestureHandlerRootView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
});
