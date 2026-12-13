import { useNavigation } from "@react-navigation/native";
import { Text, View, Button } from "react-native";

const ProductsListScreen = (props) => {
    const nav = useNavigation();
    const params = props.route.params;
        
    return (
        <View>
            <Text style={{ fontSize: 25 }}>{params?.categroy || ''}</Text>
            <Text>Products List Screen</Text>
            <Text>Products List Screen</Text>
            <Text>Products List Screen</Text>
            <Text>Products List Screen</Text>
            <Text>Products List Screen</Text>

            <Button
                title="Go to Main"
                onPress={() => nav.navigate("Main")}
            />

        </View>
    )
}

export default ProductsListScreen;
