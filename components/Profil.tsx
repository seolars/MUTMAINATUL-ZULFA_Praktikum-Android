import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

const profileImage = require('@/assets/images/PGS05630.jpg');

export default function Profil() {
    return(
        <View style={styles.profil}>
            <Image source={profileImage} style={styles.gambarProfil}></Image>
            <View style={styles.teksContainer}>
                <Text style={styles.teksTebal}>Mutmainatul Zulfa</Text>
                <Text>mutmainatulzulfaaa@gmail.com</Text>
                <Text>+2310010387</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  gambarProfil: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginEnd: 12,
  },
  profil: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 6,
    height: 72,
  },
  teksTebal: {
    fontWeight: "bold",
    fontSize: 18,
  },
  teksContainer: {
    justifyContent: "space-around",
    flex: 1,
    height: "100%"
  }
})