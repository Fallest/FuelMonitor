import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { Colors } from "@customTypes/Colors";
import { TripStats, Vehicle } from "@customTypes/types";
import { numberToStopwatch, trafficColorMatch } from "@helpers/utils";
import { Col, Grid, Row } from "react-native-easy-grid";
import { getData, StorageKeyValues } from "@helpers/dataController";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";

type TripStatListingElementProps = {
  item: TripStats;
}

export function TripStatListingElement(props: TripStatListingElementProps) {
  const { item } = props;
  const vehicleType = (getData(StorageKeyValues.vehicles) as Vehicle[]).find(vcl => vcl.licensePlate === item.vehicleId)?.type;

  return (
    <ThemedView
      style={styles.listItem}>
      <Grid style={{ width: "100%" }}>
        <Row style={styles.rows}>
          <MaterialDesignIcons name="ray-start" size={24} color={Colors.dark.icon} />
          <ThemedText type="title">{item.tripFrom}</ThemedText>
        </Row>
        <Row style={styles.rows}>
          <MaterialDesignIcons name="ray-end" size={24} color={Colors.dark.icon} />
          <ThemedText type="title">{item.tripTo}</ThemedText>
        </Row>
        {item.route && (
          <Row style={styles.rows}>
            <FontAwesome5 name="route" size={20} color={Colors.dark.icon} />
            <ThemedText type="subtitle">{item.route || "-"}</ThemedText>
          </Row>
        )}

        <Row style={{ paddingTop: 10, marginTop: 5, borderTopWidth: 1, borderTopColor: Colors.dark.icon }}>
          <Grid>
            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Avg distance</ThemedText></Row>
              <Row style={styles.dataRow}>
                <MaterialDesignIcons name="map-marker-distance" size={16} color={Colors.dark.icon} />
                <ThemedText type="defaultSemiBold">{item.distance} km</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Avg Time</ThemedText></Row>
              <Row style={styles.dataRow}>
                <FontAwesome5 name="stopwatch" size={20} color={Colors.dark.icon} />
                <ThemedText type="defaultSemiBold">{numberToStopwatch(item.avgTime) || "-"}</ThemedText>
              </Row>
            </Col>

            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Times traveled</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText type="title">{item.timesTraveled}</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Avg Traffic</ThemedText></Row>
              <Row style={styles.dataRow}>
                <FontAwesome5 name="traffic-light" size={16} color={item.avgTraffic ? trafficColorMatch(item.avgTraffic) : Colors.dark.icon} />
                <ThemedText type="defaultSemiBold">{item.avgTraffic?.charAt(0) + item.avgTraffic?.toLowerCase().replaceAll("_", " ").slice(1)}</ThemedText>
              </Row>
            </Col>

            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Vehicle</ThemedText></Row>
              <Row style={styles.dataRow}>
                <FontAwesome5 name={vehicleType?.toLowerCase()} size={20} color={Colors.dark.icon} />
                <ThemedText type="defaultSemiBold">{item.vehicleId}</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Avg Cost</ThemedText></Row>
              <Row style={styles.dataRow}>
                <MaterialDesignIcons name="currency-eur" size={20} color={Colors.dark.icon} />
                <ThemedText type="defaultSemiBold">{Math.round(item.avgCost * 100) / 100}€</ThemedText>
              </Row>
            </Col>
          </Grid>
        </Row>
      </Grid>
    </ThemedView >)
    ;
}

const styles = StyleSheet.create({
  rows: {
    columnGap: 5,
    alignItems: "center",
  },
  dataRow: {
    columnGap: 5,
    alignItems: "center",
    alignSelf: "center"
  },
  dataCol: {
    alignItems: "center"
  },
  titleRow: {
    fontSize: 13,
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
