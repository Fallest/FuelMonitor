import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { Colors } from "@customTypes/Colors";
import { Trip, Vehicle } from "@customTypes/types";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { fuelLevelColorMatch, numberToStopwatch, trafficColorMatch } from "@helpers/utils";
import { Col, Grid, Row } from "react-native-easy-grid";
import { getData, StorageKeyValues } from "@helpers/dataController";
import MaterialDesignIcons from "@react-native-vector-icons/material-design-icons";
import { useRouter } from "expo-router";

type TripListingElementProps = {
  item: Trip;
  showOnlyTitle?: boolean;
}

export function TripListingElement(props: TripListingElementProps) {
  const { item, showOnlyTitle } = props;
  const vehicleType = (getData(StorageKeyValues.vehicles) as Vehicle[]).find(vcl => vcl.licensePlate === item.vehicleId)?.type;
  const router = useRouter();

  return (
    <ThemedView
      style={styles.listItem}
      onTouchEnd={() => router.push(`/trips/${item.id}`)}
    >
      <Grid style={{ width: "100%" }}>
        <Row style={styles.rows}>
          <MaterialDesignIcons name="ray-start" size={24} color={Colors.dark.icon} />
          <ThemedText type="title">{item.tripFrom}</ThemedText>
        </Row>
        <Row style={styles.rows}>
          <MaterialDesignIcons name="ray-end" size={24} color={Colors.dark.icon} />
          <ThemedText type="title">{item.tripTo}</ThemedText>
        </Row>
        <Row style={styles.rows}>
          {item.route && (
            <>
              <FontAwesome5 name="route" size={20} color={Colors.dark.icon} />
              <ThemedText type="subtitle">{item.route || "-"}</ThemedText>
            </>
          )}
          <ThemedText type="subtitle" style={{ marginLeft: "auto" }}>
            {new Date(item.date).toLocaleDateString()}
          </ThemedText>
        </Row>

        {showOnlyTitle ? null : (
          <Row style={{ paddingTop: 10, marginTop: 5, borderTopWidth: 1, borderTopColor: Colors.dark.icon }}>
            <Grid>
              <Col style={styles.dataCol}>
                <Row><ThemedText style={styles.titleRow} type="subtitle">Distance</ThemedText></Row>
                <Row style={styles.dataRow}>
                  <MaterialCommunityIcons name="map-marker-distance" size={16} color={Colors.dark.icon} />
                  <ThemedText style={styles.text} type="defaultSemiBold">{item.distance} km</ThemedText>
                </Row>
                <Row><ThemedText style={styles.titleRow} type="subtitle">Time</ThemedText></Row>
                <Row style={styles.dataRow}>
                  <FontAwesome5 name="stopwatch" size={20} color={Colors.dark.icon} />
                  <ThemedText style={styles.text} type="defaultSemiBold">{numberToStopwatch(item.time) || "-"}</ThemedText>
                </Row>
              </Col>

              <Col style={styles.dataCol}>
                <Row><ThemedText style={styles.titleRow} type="subtitle">Load</ThemedText></Row>
                <Row style={styles.dataRow}>
                  <ThemedText style={styles.text} type="defaultSemiBold">{item.load || '-'}</ThemedText>
                </Row>
                <Row><ThemedText style={styles.titleRow} type="subtitle">Traffic</ThemedText></Row>
                <Row style={styles.dataRow}>
                  <FontAwesome5 name="traffic-light" size={16} color={item.trafficConditions ? trafficColorMatch(item.trafficConditions) : Colors.dark.icon} />
                  <ThemedText style={styles.text} type="defaultSemiBold">{item.trafficConditions ? (item.trafficConditions.charAt(0) + item.trafficConditions.toLowerCase().replaceAll("_", " ").slice(1)) : "-"}</ThemedText>
                </Row>
              </Col>

              <Col style={styles.dataCol}>
                <Row><ThemedText style={styles.titleRow} type="subtitle">Vehicle</ThemedText></Row>
                <Row style={styles.dataRow}>
                  <FontAwesome5 name={vehicleType?.toLowerCase()} size={20} color={Colors.dark.icon} />
                  <ThemedText style={styles.text} type="defaultSemiBold">{item.vehicleId}</ThemedText>
                </Row>
                <Row><ThemedText style={styles.titleRow} type="subtitle">Driving Style</ThemedText></Row>
                <Row style={styles.dataRow}>
                  <MaterialCommunityIcons name="bike-fast" size={20} color={Colors.dark.icon} />
                  <ThemedText style={styles.text} type="defaultSemiBold">{item.driving}</ThemedText>
                </Row>
                <Row><ThemedText style={styles.titleRow} type="subtitle">Fuel Remaining</ThemedText></Row>
                <Row style={styles.dataRow}>
                  <FontAwesome5 name="gas-pump" size={20} color={fuelLevelColorMatch(item.fuelRemaining)} />
                  <ThemedText style={styles.text} type="defaultSemiBold">{item.fuelRemaining * 100} %</ThemedText>
                </Row>

              </Col>
            </Grid>
          </Row>)}

        {item.notes && (
          <Row style={{
            marginTop: 10,
            backgroundColor: Colors.dark.lighterBackground,
            borderRadius: 5,
            padding: 5
          }}>
            <Grid style={{ paddingLeft: 10, paddingRight: 10 }}>
              <Col>
                <Row><ThemedText style={{
                  fontSize: 20,
                  fontWeight: 500,
                  color: Colors.dark.text
                }} type="subtitle">Notes</ThemedText></Row>
                <Row>
                  <ThemedText style={{ fontSize: 13, fontStyle: "italic" }} type="defaultSemiBold">{item.notes}</ThemedText>
                </Row>
              </Col>
            </Grid>
          </Row>
        )}
      </Grid>
    </ThemedView >
  );
}

const styles = StyleSheet.create({
  rows: {
    columnGap: 5,
    alignItems: "center",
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
