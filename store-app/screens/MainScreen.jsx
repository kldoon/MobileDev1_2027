import { useNavigation } from "@react-navigation/native";
import { Button } from "react-native";
import { Text, View } from "react-native";

const MainScreen = () => {
    const nav = useNavigation();

    return (
        <View>
            <Text>Main Screen</Text>
            <Text>Main Screen</Text>
            <Text>Main Screen</Text>
            <Text>Main Screen</Text>
            <Text>Main Screen</Text>

            <Button
                title="Add Product"
                onPress={() => nav.navigate("AddProduct")}
            />
            <Button
                title="Products List"
                onPress={() => nav.navigate("ProductsList")}
            />
        </View>
    )
}

export default MainScreen;
