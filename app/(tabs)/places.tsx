import { StyleSheet } from "react-native";

import PlacesListing from "@components/places/PlaceListing";
import { ThemedText } from "@components/ThemedText";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@customTypes/Colors";
import { useState } from "react";
import { FAB, PaperProvider, Portal } from "react-native-paper";

export default function PlacesScreen() {
  return (
    <PaperProvider>
      <SafeAreaView style={styles.areaView}>
        <ThemedText style={styles.pageTitle}>Places</ThemedText>
        <Portal>
          <FAB
            style={styles.button}
            icon="plus"
            onPress={() => console.log('Pressed')}
          />
        </Portal>

        <PlacesListing />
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
  },
});
