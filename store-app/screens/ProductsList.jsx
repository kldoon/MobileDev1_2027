import { useNavigation } from "@react-navigation/native";
import { Text, View, Image, ScrollView, StyleSheet } from "react-native";

const ProductsListScreen = (props) => {
  const nav = useNavigation();
  const params = props.route.params;

  return (
    <View>
      <ScrollView stickyHeaderIndices={[1]}>
        <Image
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          source={{
            uri: 'https://img.magnific.com/free-vector/pastel-rainbow-coloured-watercolour-texture-background_1048-17703.jpg'
          }} />
        <Text style={{ backgroundColor: "#a3a3a3" }}>Name | City | Quantity | Desc</Text>
        {
          props.products.map((p, index) => <View key={index}>
            <Text style={styles.item}>
              {p.name}  |  {p.city} | {p.quantity}  | {p.desc} | {p.fastDelivery.toString()}
            </Text>
          </View>
          )
        }
      </ScrollView>
    </View>
  )
}

export default ProductsListScreen;


const styles = StyleSheet.create({
  item: {
    margin: 5,
    borderColor: "#a3a3a3",
    borderWidth: 1,
    backgroundColor: "#03e3e3e"
  }
})