import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function CustomModal({ visible, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          <Text style={styles.title}>🌙 Modal Personalizado</Text>
          <Text style={styles.text}>
            Soy un modal personalizado.
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.btn, { backgroundColor: "#FF3B30" }]} onPress={onClose}>
              <Text style={styles.btnText}>Cerrar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btn, { backgroundColor: "#34C759" }]} onPress={onClose}>
              <Text style={styles.btnText}>Aceptar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.8)" },
  modalBox: {
    backgroundColor: "#1c1c1e",
    padding: 30,
    borderRadius: 20,
    width: 300,
    alignItems: "center",
  },
  title: { fontSize: 20, color: "white", fontWeight: "bold", marginBottom: 12 },
  text: { fontSize: 16, color: "#ccc", textAlign: "center", marginBottom: 20 },
  buttonRow: { flexDirection: "row", justifyContent: "space-between", width: "100%" },
  btn: { flex: 1, paddingVertical: 12, marginHorizontal: 5, borderRadius: 8, alignItems: "center" },
  btnText: { color: "white", fontWeight: "bold" },
});
