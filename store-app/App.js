import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AddProductScreen from './screens/AddProduct';
import MainScreen from './screens/MainScreen'
import ProductsListScreen from './screens/ProductsList'
import { useState } from 'react';

export default function App() {
  const Stack = createStackNavigator();
  const [products, setProducts] = useState([]);

  const handleNewProduct = (data) => {
    const tmp = [...products, data];
    setProducts(tmp);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Main">
        <Stack.Screen
          name="Main"
          component={MainScreen}
          options={{
            animation: 'slide_from_bottom',
            title: "Store Front",
            headerTitleStyle: { fontSize: 18, color: '#5585f6' },
            headerRight: () => (<MaterialCommunityIcons style={{ marginRight: 20 }} name="basket-plus-outline" size={24} color="#a51133" />),

          }}
        />
        <Stack.Screen
          name="AddProduct"
          component={(props) => <AddProductScreen {...props} handleNewProduct={handleNewProduct} />}
        />
        <Stack.Screen
          name="ProductsList"
          component={(props) => <ProductsListScreen {...props} products={products} />}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({

});
