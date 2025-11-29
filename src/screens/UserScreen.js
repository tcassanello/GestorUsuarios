// src/screens/UserScreen.js
import React, { useEffect } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import { fetchUsers } from "../features/users/usersSlice";

import UserList from "../components/UserList";
import UserForm from "../components/UserForm";

export default function UserScreen() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Gestor de Usuarios de Prueba</Text>

      {/* Loading inicial */}
      {status === "loading" && items.length === 0 && (
        <>
          <ActivityIndicator size="large" />
          <Text style={styles.info}>Cargando usuarios...</Text>
        </>
      )}

      {/* Error */}
      {error && <Text style={styles.error}>{error}</Text>}

      {/* Lista de usuarios */}
      <UserList users={items} />

      {/* Formulario para crear usuarios */}
      <UserForm />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f4f4f4",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  info: {
    marginTop: 10,
    textAlign: "center",
  },
  error: {
    color: "red",
    fontWeight: "bold",
    marginVertical: 10,
  },
});
