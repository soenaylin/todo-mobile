import {
  View,
  TextInput,
  StyleSheet,
  Button,
  TouchableOpacity,
} from "react-native";
import { useEffect, useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";

const styles = StyleSheet.create({
  inputGroup: {
    margin: 20,
    padding: 2,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#559",
    borderRadius: 100,
  },
  input: {
    flexGrow: 1,
    // color: "white",
    maxWidth: 249,
    marginStart: 17,
    overflow: "hidden",
    fontSize: 16,
  },
});

const api = "http://192.168.43.228:8888/tasks";

export default function Edit() {
  const { id } = useLocalSearchParams();

  const [name, setName] = useState("");

  useEffect(() => {
    (async () => {
      const res = await fetch(`${api}/${id}`);
      const item = await res.json();

      setName(item.name);
    })();
  }, []);

  async function update() {
    if(name) {
        await fetch(`${api}/${id}`, {
            method: "PUT",
            body: JSON.stringify({ name }),
            headers: {
              "Content-Type": "application/json",
            },
          });
    } else {
        fetch(`${api}/${id}`, { method: "DELETE" });
    }

    router.replace("/");
  }
  return (
    <View>
      <View style={styles.inputGroup}>
        <TextInput value={name} onChangeText={setName} style={styles.input} />
        {/* <Button title="Update" onPress={update} /> */}
        <TouchableOpacity onPress={update}>
          <Ionicons name="add-circle" size={48} style={{ color: "#559" }} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
