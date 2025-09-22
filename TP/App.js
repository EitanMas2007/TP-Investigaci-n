import React, { useState } from "react";
import { View, Text, Button, Alert, Modal, Pressable, StyleSheet } from "react-native";
import CustomModal from "./CustomModal";

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [customVisible, setCustomVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* Botón que dispara Alert */}
      <Button
        title="Mostrar Alert"
        onPress={() =>
          Alert.alert("Alerta!", "Soy un Alert nativo", [
            { text: "Cancelar", style: "cancel" },
            { text: "Aceptar", onPress: () => console.log("Aceptado!") },
          ])
        }
      />

      {/* Botón que abre un Modal simple */}
      <Button title="Mostrar Modal" onPress={() => setModalVisible(true)} />

      {/* Botón que abre tu Modal reutilizable */}
      <Button title="Mostrar CustomModal" onPress={() => setCustomVisible(true)} />

      {/* Modal simple */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalContent}>
            <Text>Este es un Modal básico 🎉</Text>
            <Pressable style={styles.button} onPress={() => setModalVisible(false)}>
              <Text style={{ color: "white" }}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Modal reutilizable */}
      <CustomModal visible={customVisible} onClose={() => setCustomVisible(false)}>
        <Text style={{ fontSize: 16, marginBottom: 10 }}>
          Soy un Modal Reutilizable con animación 💜
        </Text>
        <Pressable style={styles.button} onPress={() => setCustomVisible(false)}>
          <Text style={{ color: "white" }}>Cerrar</Text>
        </Pressable>
      </CustomModal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    width: 250,
    alignItems: "center",
  },
  button: {
    marginTop: 15,
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 10,
  },
});
