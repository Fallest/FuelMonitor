import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { Colors } from "@customTypes/Colors";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RefuelsScreen() {
  return (
    <SafeAreaView style={styles.areaView}>
      <ThemedText style={styles.pageTitle}>Refuels</ThemedText>
    </SafeAreaView>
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
  }
});
