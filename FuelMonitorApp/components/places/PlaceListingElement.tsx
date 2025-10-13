import { ThemedText } from "@components/ThemedText";
import { Colors } from "@customTypes/Colors";
import { Place } from "@customTypes/types";
import { Icon, IconButton, ListItem, Tooltip } from "@mui/material";
import { StyleSheet } from "react-native";
import EditLocationAltIcon from '@mui/icons-material/EditLocationAlt';

type PlacesListingElementProps = {
  place: Place;
  index: number;
}

export default function PlacesListingElement(props: PlacesListingElementProps) {

  return (
    <ListItem
      key={props.index}
      style={styles.listItem}>
      <div>
        <ThemedText type="title">{props.place.name}</ThemedText>
        <br />
        <ThemedText type="subtitle">{`${props.place.latitude || 'N/A'}, ${props.place.longitude || 'N/A'}${props.place.zoom ? ', z' + props.place.zoom : ''}`}</ThemedText>
      </div>
      <div style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        alignItems: "end",
        verticalAlign: "center"
      }}>
        <Tooltip title="Not implemented">
          <IconButton disabled>
            <EditLocationAltIcon htmlColor="gray" />
          </IconButton>
        </Tooltip>
      </div>
    </ListItem >
  );
}

const styles = StyleSheet.create({
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.dark.lightBackground,
    borderRadius: 10,
    marginBottom: 5
  }
});