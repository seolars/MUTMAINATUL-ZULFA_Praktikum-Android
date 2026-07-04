import Card from "@/components/Card";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { GetUsers } from "../api/GetUsers";

export default function Users() {
  const [data, setData] = useState(null);

  useEffect(() => {
    GetUsers.then((result) => {
      // Struktur API baru ada di dalam 'restaurants'
      setData(result?.data.restaurants); 
    });
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <Card
            id={item.id}
            // URL gambar harus digabung dengan base URL agar muncul
            sumberGambar={`https://restaurant-api.dicoding.dev/images/small/${item.pictureId}`}
            judul={item.name}
            keterangan={item.city}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
});