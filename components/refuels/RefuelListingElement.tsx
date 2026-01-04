import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { Colors } from "@customTypes/Colors";
import { Refuel, Vehicle } from "@customTypes/types";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Col, Grid, Row } from "react-native-easy-grid";
import { getData, StorageKeyValues } from "@helpers/dataController";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";

type RefuelListingElementProps = {
  item: Refuel;
}

export function RefuelListingElement(props: RefuelListingElementProps) {
  const { item } = props;
  const vehicle = (getData(StorageKeyValues.vehicles) as Vehicle[]).find(vcl => vcl.licensePlate === item.vehicleId);
  const nextRefuel = (getData(StorageKeyValues.refuels) as Refuel[])
    .filter(rfl => rfl.vehicleId === item.vehicleId && new Date(rfl.date) > new Date(item.date))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
  const range = nextRefuel ? nextRefuel.totalKmsAtRefuel - item.totalKmsAtRefuel : null;

  return (
    <ThemedView
      style={styles.listItem}>
      <Grid style={{ width: "100%" }}>
        <Row style={styles.rows}>
          <FontAwesome5 name={vehicle?.type.toLowerCase()} size={20} color={Colors.dark.icon} />
          <ThemedText style={styles.title} type="defaultSemiBold">{vehicle?.model}</ThemedText>
        </Row>
        <Row style={styles.rows}>
          <FontAwesome5 name="gas-pump" size={20} color={Colors.dark.icon} />
          <ThemedText type="subtitle">
            {item.placeId || "N/A"}
          </ThemedText>
          <ThemedText type="subtitle" style={{ marginLeft: "auto" }}>
            {new Date(item.date).toLocaleDateString()}
          </ThemedText>
        </Row>
        <Row style={{ paddingTop: 10, marginTop: 5, borderTopWidth: 1, borderTopColor: Colors.dark.icon }}>
          <Grid>
            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Fuel left</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{item.fuelRemaining * 100} %</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Cost</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{item.cost} €</ThemedText>
              </Row>
            </Col>

            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Fuel Ammount</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{item.liters} L</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">€/L</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{(item.cost / item.liters).toPrecision(4)} €/L</ThemedText>
              </Row>
            </Col>

            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Odometer</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{item.totalKmsAtRefuel} km</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Range</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{range ? `${range.toFixed(1)} km` : "N/A"}</ThemedText>
              </Row>
            </Col>
          </Grid>
        </Row>
        <Row style={{ paddingTop: 10, marginTop: 5, borderTopWidth: 1, borderTopColor: Colors.dark.icon }}>
          <Col style={styles.dataCol}>
            <Row><ThemedText style={styles.titleRow} type="subtitle">Fuel Economy</ThemedText></Row>
          </Col>
          <Col style={styles.dataCol}>
            <Row style={styles.dataRow}>
              <ThemedText style={styles.text} type="defaultSemiBold">{range ? `${(range / item.liters).toFixed(1)} km/L` : "N/A"}</ThemedText>
            </Row>
          </Col>
          <Col style={styles.dataCol}>
            <Row style={styles.dataRow}>
              <ThemedText style={styles.text} type="defaultSemiBold">{range ? `${(item.cost / range).toFixed(3)} €/km` : "N/A"}</ThemedText>
            </Row>
          </Col>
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
    fontSize: 14,
  },
  dataCol: {
    alignItems: "center"
  },
  titleRow: {
    fontSize: 15,
    fontWeight: 300,
    alignItems: "center",
    alignSelf: "center"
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
