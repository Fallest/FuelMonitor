import { StyleSheet } from "react-native";

import { ThemedText } from "@components/ThemedText";
import { ThemedView } from "@components/ThemedView";
import { Colors } from "@customTypes/Colors";
import { Refuel } from "@customTypes/types";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Col, Grid, Row } from "react-native-easy-grid";

type RefuelListingElementProps = {
  item: Refuel;
}

export function RefuelListingElement(props: RefuelListingElementProps) {
  const { item } = props;

  return (
    <ThemedView
      style={styles.listItem}>
      <Grid style={{ width: "100%" }}>
        <Row style={styles.rows}>
          <MaterialIcons name="work" size={20} color={Colors.dark.icon} />
          <ThemedText style={styles.title} type="defaultSemiBold">{ }</ThemedText>
        </Row>
        <Row style={{ paddingTop: 10, marginTop: 5, borderTopWidth: 1, borderTopColor: Colors.dark.icon }}>
          <Grid>
            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Municipio</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{ }</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Jornada</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{ }</ThemedText>
              </Row>
            </Col>

            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Salario</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{ } €/mes</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Ocupación</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{ }</ThemedText>
              </Row>
            </Col>

            <Col style={styles.dataCol}>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Categoría</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{ }</ThemedText>
              </Row>
              <Row><ThemedText style={styles.titleRow} type="subtitle">Subcategoría</ThemedText></Row>
              <Row style={styles.dataRow}>
                <ThemedText style={styles.text} type="defaultSemiBold">{ }</ThemedText>
              </Row>
            </Col>
          </Grid>
        </Row>
        <Row style={{ paddingTop: 10, marginTop: 5, borderTopWidth: 1, borderTopColor: Colors.dark.icon }}>
          <ThemedText style={styles.text} type="subtitle">{ }</ThemedText>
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
