import Card from "@/components/Card"; // Memanggil (import) komponen Card
import { FlatList, StyleSheet, View } from "react-native";

const dataCard = require('@/assets/dataCard.json');

export default function Index() {
  return (
    <View style={styles.container}>
      <FlatList
        data={dataCard.posts}
        renderItem={({ item, index }) => (
          <Card
            id={item.id}
            sumberGambar={item.sumberGambar}
            judul={item.judul}
            keterangan={item.keterangan}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ffffff', // Background putih agar kontras dengan card hitam
  }
});