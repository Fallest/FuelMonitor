import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { Colors } from "@customTypes/Colors";
import { Trip, Vehicle } from "@customTypes/types";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Col, Grid, Row } from "react-native-easy-grid";
import { getData, StorageKeyValues } from "@helpers/dataController";
import Ionicons from "@expo/vector-icons/Ionicons";
import { fuelLevelColorMatch } from "@helpers/utils";

type VehicleListingElementProps = {
  item: Vehicle;
}

export function VehicleListingElement(props: VehicleListingElementProps) {
  const { item } = props;
  const fuelRemaining = (getData(StorageKeyValues.trips) as Trip[]).findLast(trip => trip.vehicleId === item.licensePlate)?.fuelRemaining || 0;

  return (
    <ThemedView
      style={styles.listItem}>
      <Grid style={{ width: "100%" }}>
        <Row style={styles.rows}>
          <FontAwesome5 name={item.type.toLowerCase()} size={20} color={Colors.dark.icon} />
          <ThemedText style={styles.title} type="defaultSemiBold">{item.model}</ThemedText>
        </Row>
        <Row style={{ paddingTop: 10, marginTop: 5, borderTopWidth: 1, borderTopColor: Colors.dark.icon }}>
          <Grid>
            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">License Plate</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{item.licensePlate}</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Odometer</ThemedText></Row>
              <Row style={styles.dataRow}>
                <Ionicons name="speedometer-outline" size={16} color={Colors.dark.icon} />
                <ThemedText style={styles.text} type="defaultSemiBold">{item.odometer} km</ThemedText>
              </Row>
            </Col>

            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Type</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{item.type}</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">VIN</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{item.vin || "-"}</ThemedText>
              </Row>
            </Col>

            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Fuel Type</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{item.fuelType}</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Fuel Remaining</ThemedText></Row>
              <Row style={styles.dataRow}>
                <FontAwesome5 name="gas-pump" size={20} color={fuelLevelColorMatch(fuelRemaining)} />
                <ThemedText style={styles.text} type="defaultSemiBold">{fuelRemaining * 100} %</ThemedText>
              </Row>
            </Col>
          </Grid>
        </Row>
      </Grid>
    </ThemedView >
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: "600"
  },
  rows: {
    columnGap: 5,
    alignItems: "center"
  },
  dataRow: {
    columnGap: 5,
    alignItems: "center",
    alignSelf: "center",
  },
  text: {
    fontSize: 14
  },
  dataCol: {
    alignItems: "center"
  },
  titleRow: {
    fontSize: 15,
    fontWeight: 300,
    alignItems: "center",
    alignSelf: "center",
    color: Colors.dark.text
  },
  listItem: {
    flexDirection: "column",
    alignItems: "flex-start",
    backgroundColor: Colors.dark.lightBackground,
    borderRadius: 10,
    padding: 10,
    marginBottom: 5
  }
});
