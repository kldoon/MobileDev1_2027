import { StyleSheet, Text, View, Image, Pressable, Button } from 'react-native';
import AddProduct from './components/AddProduct.jsx';
import { useState } from 'react';

import icon from './assets/icon.jpg';

export default function App() {
  const [products, setProducts] = useState([]);
  const [currentScreen, setCurrentScreen] = useState(1);

  const newProduct = (data) => {
    // craete a copy of the array, and add new item to it
    const tmp = [...products, data];
    setProducts(tmp);
  };

  return (
    <View>
      <Button title="Screen 1" onPress={() => setCurrentScreen(1)} />
      <Button title="Screen 2" onPress={() => setCurrentScreen(2)} />
      {currentScreen === 1 ? (
        <View>
          <Text>Screen 1</Text>
        </View>
      ) : (
        <View style={styles.container}>
          <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
            <Pressable
              onPress={() => {
                console.log('You clicked the Image!');
              }}>
              <Image
                style={{
                  width: 50,
                  height: 50,
                }}
                resizeMode="cover" // contain, repeat, stretch
                source={{
                  uri: 'https://www.shutterstock.com/image-vector/vector-modern-flat-app-icon-260nw-350381579.jpg',
                }}
              />
            </Pressable>
            <Text style={styles.title}>Store App</Text>
            <Image
              style={{
                width: 50,
                height: 50,
                borderRadius: '50%',
              }}
              resizeMode="contain"
              source={icon}
            />
          </View>
          <View>
            <Pressable
              onPress={() => {
                console.log('You Pressed the fancy button!');
              }}
              style={{
                backgroundColor: '#4499aa',
                width: 100,
                padding: 10,
                borderRadius: 20,
                borderTopColor: '#2244cc',
                borderTopWidth: 3,
                borderLeftColor: '#2244cc',
                borderLeftWidth: 2,
              }}>
              <Text style={{ textAlign: 'center' }}>Press Me!</Text>
            </Pressable>
          </View>
          <AddProduct products={products} newProduct={newProduct} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  title: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
