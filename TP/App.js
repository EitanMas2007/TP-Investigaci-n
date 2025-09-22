import React, { useState } from "react";
import { View, Text, Button, Alert, Modal, StyleSheet, TouchableOpacity } from "react-native";
import CustomModal from "./CustomModal";

export default function App() {
  const [basicModalVisible, setBasicModalVisible] = useState(false);
  const [customModalVisible, setCustomModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alert vs Modal</Text>
      <Text style={styles.subtitle}>Ejemplo comparativo</Text>

      {/* Alert */}
      <Button
        title="Mostrar Alert"
        color="#FF3B30"
        onPress={() =>
          Alert.alert("Alerta del sistema", "Soy un Alert", [
            { text: "Cancelar", style: "cancel" },
            { text: "Aceptar", onPress: () => console.log("Aceptado!") },
          ])
        }
      />

      {/* Modal básico */}
      <View style={{ marginTop: 20 }}>
        <Button title="Mostrar Modal Básico" color="#007AFF" onPress={() => setBasicModalVisible(true)} />
      </View>
      <Modal visible={basicModalVisible} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.basicModal}>
            <Text style={styles.basicText}>Este es un Modal básico</Text>
            <TouchableOpacity style={styles.basicButton} onPress={() => setBasicModalVisible(false)}>
              <Text style={styles.basicButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal personalizado */}
      <View style={{ marginTop: 20 }}>
        <Button title="Mostrar CustomModal" color="#34C759" onPress={() => setCustomModalVisible(true)} />
      </View>
      <CustomModal visible={customModalVisible} onClose={() => setCustomModalVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f2f2f7" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 6 },
  subtitle: { fontSize: 16, color: "#666", marginBottom: 30 },
  overlay: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  basicModal: { backgroundColor: "white", padding: 25, borderRadius: 10, alignItems: "center", width: 250 },
  basicText: { fontSize: 16, marginBottom: 15, textAlign: "center" },
  basicButton: { backgroundColor: "#007AFF", paddingHorizontal: 20, paddingVertical: 10, borderRadius: 6 },
  basicButtonText: { color: "white", fontWeight: "bold" },
});
