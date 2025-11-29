import { FlatList } from "react-native";
import UserCard from "./UserCard";

export default function UserList({ users }) {
  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id?.toString() ?? Math.random().toString()}
      renderItem={({ item }) => <UserCard user={item} />}
    />
  );
}
