import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TextInput,
  Button,
  TouchableOpacity,
} from "react-native";

import Ionicons from "@expo/vector-icons/Ionicons";

const styles = StyleSheet.create({
  // header: {
  //   backgroundColor: "#559",
  //   padding: 20,
  //   paddingTop: 50,
  // },
  // title: {
  //   fontSize: 21,
  //   color: "white",
  // },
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
  list: {
    marginLeft: 20,
    marginRight: 20,
    // borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 10,
    overflow: "visible",
  },
  item: {
    padding: 20,
    borderBottomWidth: 1,
    borderColor: "#aaa",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // overflow: "hidden",
  },
  itemText: {
    fontSize: 16,
    // color: "white",
    maxWidth: 200,
  },
  itemTextColor: {
    // color: "white",
  },
});

const api = "http://192.168.43.228:8888/tasks";

export default function Index() {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    (async () => {
      const res = await fetch(api);
      setData(await res.json());
    })();
  }, []);

  async function add() {
    const res = await fetch(api, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: input }),
    });

    const item = await res.json();

    setData([ item, ...data]);
    setInput("");
  }

  // function remove(id) {
  //   setData(data.filter(item => item._id !== id));

  //   fetch(`${api}/${id}`, {method: 'DELETE' });
  // }

  function toggle(id) {
    fetch(`${api}/${id}/toggle`, { method: "PUT" });

    setData(
      data.map((item) => {
        if (item._id === id) item.done = !item.done;
        return item;
      })
    );
  }

  const remove = (id) => () => {
    setData(data.filter((item) => item._id !== id));

    fetch(`${api}/${id}`, { method: "DELETE" });
  };

  return (
    <ScrollView>
      <View>
        {/* <Link href="/edit" style={styles.itemTextColor}>
          Edit
        </Link> */}
      </View>

      <View style={[styles.inputGroup, { position: ''}]}>
        <TextInput style={styles.input} onChangeText={setInput} value={input}/>
        {/* <Button title="Add" onPress={add} /> */}
        <TouchableOpacity onPress={add}>
          <Ionicons name="add-circle" size={48} style={{ color: "#559" }} />
        </TouchableOpacity>
      </View>

      <View style={styles.list}>
        {data
          .filter((item) => !item.done)
          .map((item) => {
            return (
              <View style={styles.item} key={item._id}>
                <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
                  <TouchableOpacity onPress={() => toggle(item._id)}>
                    <Ionicons
                      name="square-outline"
                      size={19}
                      gap={8}
                      style={{ color: "green" }}
                    />
                  </TouchableOpacity>

                  <Text style={styles.itemText}>{item.name}</Text>
                </View>

                <View style={{ flexDirection: "row", gap: 8 }}>
                  <TouchableOpacity>
                    <Link href={`/edit/${item._id}`}>
                      <Ionicons
                        name="pencil"
                        size={18}
                        style={{ color: "#1789FC" }}
                      />
                    </Link>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={remove(item._id)}>
                    <Ionicons name="trash" size={18} color="#9E2A2B" />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
      </View>

      <View style={[styles.list, { marginTop: 20 }]}>
        {data
          .filter((item) => item.done)
          .map((item) => {
            return (
              <View style={styles.item} key={item._id}>
                <View style={{ flexDirection: "row", gap: 8, alignItems: "center" }}>
                  <TouchableOpacity onPress={() => toggle(item._id)}>
                    <Ionicons
                      name="checkbox"
                      size={19}
                      gap={8}
                      style={{ color: "green" }}    
                    />
                  </TouchableOpacity>

                  <Text style={styles.itemText}>{item.name}</Text>
                </View>

                <View style={{ flexDirection: "row", gap: 8 }}>
                  <TouchableOpacity>
                    <Link href={`/edit/${item._id}`}>
                      <Ionicons
                        name="pencil"
                        size={18}
                        style={{ color: "#1789FC" }}
                      />
                    </Link>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={remove(item._id)}>
                    <Ionicons name="trash" size={18} color="#9E2A2B" />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
      </View>
    </ScrollView>
  );
}
