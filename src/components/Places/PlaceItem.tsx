import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export function PlaceItem({ place, onSelect }) {
  return (
    <Pressable onPress={onSelect} style={styles.placeItem}>
      <Image source={{ uri: place.imageUri }} style={styles.image} />
      <View>
        <Text>{place.title}</Text>
        <Text>{place.address}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  placeItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
    padding: 8,
    backgroundColor: "#ccc",
    borderRadius: 6,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 6,
    marginRight: 16,
  },
});
