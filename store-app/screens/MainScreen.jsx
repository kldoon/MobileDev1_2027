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

            {
                nav.canGoBack() ? <Button
                    title="<- Back"
                    onPress={() => nav.goBack()}
                /> : null
            }

            <View style={{ margin: 5, borderWidth: 2, borderColor: '#a1a1a1', rowGap: 10 }}>
                <Button
                    title="Electronics"
                    onPress={() => nav.navigate("ProductsList", { categroy: 'Electronics' })}
                />
                <Button
                    title="Clothing"
                    onPress={() => nav.navigate("ProductsList", { categroy: 'Clothing' })}
                />
                <Button
                    title="Toys"
                    onPress={() => nav.navigate("ProductsList", { categroy: 'Toys' })}
                />
            </View>
        </View>
    )
}

export default MainScreen;
