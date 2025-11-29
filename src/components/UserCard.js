import { View, Text, StyleSheet, Image } from "react-native";

export default function UserCard({ user }) {
  const fullName = user.first_name 
    ? `${user.first_name} ${user.last_name}`
    : user.name; 

  return (
    <View style={styles.card}>
      {user.avatar && (
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
      )}

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{fullName}</Text>

        {user.email && <Text style={styles.email}>{user.email}</Text>}

        {user.job && <Text style={styles.job}>Puesto: {user.job}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    marginVertical: 6,
    elevation: 2,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  email: {
    color: "#444",
    marginTop: 2,
  },
  job: {
    color: "#222",
    marginTop: 4,
    fontStyle: "italic",
  },
});
