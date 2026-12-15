import { useNavigation } from "@react-navigation/native";
import { StyleSheet, ScrollView, Text, View, Image, Pressable, Button } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';

import icon from '../assets/icon.jpg';

const MainScreen = () => {
  const nav = useNavigation();

  return (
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
      <View style={{ marginBottom: 20 }}>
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

      <ScrollView horizontal style={{ height: 40 }}>
        <Text>
          ✅<AntDesign name="aim" size={24} color="black" />
          <AntDesign name="user-add" size={18} color="#ff00ff" />
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </Text>
      </ScrollView>
    </View>
  )
}

export default MainScreen;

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
