import { StyleSheet, TouchableHighlight } from "react-native";

import FontAwesome from '@expo/vector-icons/FontAwesome';
import Listing, { ListingFilterType, ListingOrderByType } from "@components/listings/Listing";
import SlideUpModal from "@components/SlideUpModal";
import { TripStatListingElement } from "@components/stats/TripStatListingElement";
import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { Colors } from "@customTypes/Colors";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useEffect, useState } from "react";
import { Grid, Row } from "react-native-easy-grid";
import { ActivityIndicator, Searchbar } from 'react-native-paper';
import { SafeAreaView } from "react-native-safe-area-context";

export default function StatsScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [changeLoadState, setChangeLoadState] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [fromSearch, setFromSearch] = useState("");
  const [toSearch, setToSearch] = useState("");
  const [listingFilters, setFilters] = useState<ListingFilterType>({
    operand: "AND",
    filters: [
      { valueKey: "tripFrom", value: fromSearch },
      { valueKey: "tripTo", value: toSearch }
    ]
  });
  const [orderBy, setOrderBy] = useState<ListingOrderByType>({
    key: "timesTraveled",
    direction: "desc"
  });

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    setFilters({
      operand: "AND",
      filters: [
        { valueKey: "tripFrom", value: fromSearch },
        { valueKey: "tripTo", value: toSearch }
      ]
    });
  }, [fromSearch, toSearch]);

  return (
    <SafeAreaView style={styles.areaView}>
      <ThemedText style={styles.pageTitle}>Stats</ThemedText>

      {isLoading && <ActivityIndicator size="large" color={Colors.dark.icon} />}

      <SlideUpModal
        visible={modalVisible}
        close={() => setModalVisible(false)}
      >
        <ThemedView style={{ height: 300, marginBottom: 70 }}>
          <Grid>
            <Row>
              <ThemedText type="title" style={{ marginTop: 10 }}>From</ThemedText>
            </Row>
            <Row>
              <Searchbar
                placeholder='Search "from" places'
                value={fromSearch}
                onChangeText={setFromSearch}
                style={styles.textInput}
              />
            </Row>

            <Row>
              <ThemedText type="title" style={{ marginTop: 10 }}>To</ThemedText>
            </Row>
            <Row>
              <Searchbar
                placeholder='Search "to" places'
                value={toSearch}
                onChangeText={setToSearch}
                style={styles.textInput}
              />
            </Row>
          </Grid>
        </ThemedView>
      </SlideUpModal>

      <TouchableHighlight
        style={styles.button}
        onPress={() => setModalVisible(true)}
        underlayColor={Colors.dark.button.pressed}
      >
        <MaterialIcons name="filter-alt" size={24} color={Colors.dark.background} />
      </TouchableHighlight>

      <TouchableHighlight
        style={{ ...styles.button, bottom: 130 }}
        onPress={() => setOrderBy(prev => ({
          ...prev,
          direction: prev.direction === "asc" ? "desc" : "asc"
        }))}
        underlayColor={Colors.dark.button.pressed}
      >
        <FontAwesome name={`sort-${orderBy.direction}`} size={24} color={Colors.dark.background} />
      </TouchableHighlight>

      <Listing
        dataType="stats"
        keyExtractor="id"
        renderItem={({ item }) => <TripStatListingElement item={item} />}
        filter={listingFilters}
        orderBy={orderBy}
      />
    </SafeAreaView >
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
    bottom: 70,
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