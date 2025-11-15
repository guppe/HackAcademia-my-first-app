import { UserCard } from "@/components/UserCard";
import { useState } from "react";
import { Button, Text, View } from "react-native";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <View>
      <Text>カウント: {count}</Text>
      <Button title="Increment" onPress={() => setCount(count + 1)} />
      <Button title="Decrement" onPress={() => setCount(count - 1)} />
      <Button title="Reset" onPress={() => setCount(0)} />
    </View>
  );
}

export default function Index() {
  const users = [
    { name: "Alice", age: 30, email: "alice@example.com" },
    { name: "Bob", age: 25, email: "bob@example.com" },
    { name: "Charlie", age: 35, email: "charlie@example.com" },
    { name: "David", age: 28, email: "david@example.com" },
  ];

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {users.map((user) => (
        <UserCard
          key={user.email}
          name={user.name}
          age={user.age}
          email={user.email}
        />
      ))}

      <Counter />
    </View>
  );
}
