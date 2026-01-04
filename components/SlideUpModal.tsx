import { Modal, StyleSheet, TouchableHighlight } from "react-native";
import { ThemedView } from "./ThemedView";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from "@customTypes/Colors";
import { PropsWithChildren } from "react";


type SlideUpModalProps = {
  visible: boolean;
  close: () => void;
}

function SlideUpModal(props: SlideUpModalProps & PropsWithChildren) {
  return <Modal
    animationType="slide"
    transparent={true}
    visible={props.visible}
    onRequestClose={props.close}
  >
    <ThemedView style={styles.modalScreen}>
      <ThemedView style={styles.modalView}>

        {props.children}

        <TouchableHighlight
          style={styles.button}
          onPress={props.close}
          underlayColor={Colors.dark.button.pressed}
        >
          <MaterialIcons name="keyboard-arrow-down" size={24} color={Colors.dark.background} />
        </TouchableHighlight>
      </ThemedView>
    </ThemedView>
  </Modal>;
}

const styles = StyleSheet.create({
  modalScreen: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: "#3d3d3daf",
  },
  modalView: {
    backgroundColor: Colors.dark.background,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    padding: 35,
    alignItems: 'center',
    zIndex: 3,
    width: "100%"
  },
  button: {
    borderRadius: 30,
    padding: 15,
    backgroundColor: Colors.dark.button.default,
    position: "absolute",
    bottom: 70,
    right: 10,
    zIndex: 2,
  }
});

export default SlideUpModal;