// app/(tabs)/profile.tsx
import React, { useEffect } from "react";
import { View, Text, Image, ActivityIndicator, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "../../src/features/users/usersSlice";

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state: any) => state.users);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchUsers() as any);
    }
  }, [status, dispatch]);

  const user = items[items.length - 1]; //  último usuario como perfil

  if (status === "loading" && !user) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Cargando perfil...</Text>
      </View>
    );
  }

  if (error && !user) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.center}>
        <Text>No hay datos de perfil disponibles.</Text>
      </View>
    );
  }

  const fullName = user.first_name
    ? `${user.first_name} ${user.last_name}`
    : user.name || "Usuario sin nombre";

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Perfil</Text>
      {user.avatar && (
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
      )}

      <Text style={styles.name}>{fullName}</Text>

      {user.email && <Text style={styles.email}>{user.email}</Text>}

      {user.job && <Text style={styles.job}>Puesto: {user.job}</Text>}

      {user.createdAt && (
        <Text style={styles.createdAt}>
          Creado: {new Date(user.createdAt).toLocaleString()}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 40,
    paddingHorizontal: 16,
    backgroundColor: "#f4f4f4",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    backgroundColor: "#ddd",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    color: "#444",
    marginBottom: 4,
  },
  job: {
    fontSize: 16,
    marginTop: 8,
    fontStyle: "italic",
  },
  createdAt: {
    marginTop: 8,
    color: "#666",
  },
  error: {
    color: "red",
    fontWeight: "bold",
  },
});
