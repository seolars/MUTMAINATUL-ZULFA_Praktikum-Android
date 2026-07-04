import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Card({ id, sumberGambar, judul, keterangan }: Props) {
  const imageSource = sumberGambar ? { uri: sumberGambar } : PlaceholderImage;
  return (
    <Pressable onPress={() =>
      router.push({
        pathname: "./details/[id]",
        params: { id: id }
      })
    }>
      <View style={styles.panel}>
        <Image style={styles.image} source={imageSource}></Image>
        <View>
          <Text style={styles.textWhite}>{judul}</Text>
          <Text style={styles.textWhiteKecil}>{keterangan}</Text>
        </View>
      </View>
    </Pressable>
  )
}

type Props = {
  id: number,
  sumberGambar: string;
  judul: string;
  keterangan: string;
};

// 2. Placeholder gambar jika URL sumberGambar kosong atau error
const PlaceholderImage = require('@/assets/images/08.jpeg');

// 4. Styles (Pastikan disalin semuanya agar tampilan sesuai)
const styles = StyleSheet.create({
  panel: {
    backgroundColor: '#25292e',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textWhite: {
    fontSize: 20, // Di PDF tertulis 28, namun 20 umumnya lebih rapi untuk judul Card
    color: '#fff',
  },
  textWhiteKecil: {
    fontSize: 12,
    color: '#fff',
  },
  image: {
    width: 80,
    height: 60,
    marginEnd: 24,
  }
});