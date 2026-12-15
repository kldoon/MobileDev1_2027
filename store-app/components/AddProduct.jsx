import { View, ScrollView, Text, TextInput, Button, StyleSheet, Image } from 'react-native';

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Checkbox } from 'expo-checkbox';

import { useState } from 'react';

const FindProduct = (props) => {
  const [data, setData] = useState({
    name: "",
    city: "",
    quantity: 0,
    desc: "",
    fastDelivery: false
  });

  const handleDataChange = (value, field) => {
    setData({ ...data, [field]: value });
  }

  const handleSubmit = () => {
    props.newProduct(data);

    setData({
      name: "",
      city: "",
      quantity: 0,
      desc: "",
      fastDelivery: false
    });
  }

  return (
    <View style={{ flex: 1 }}>
      <Text>Add New Product</Text>
      <View style={styles.inputGroup}>
        
        <Text><MaterialCommunityIcons name="package" size={24} color="#a51133" /> Product Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Search for Product"
          value={data.name}
          onChangeText={val => handleDataChange(val, "name")}
          maxLength={30}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text><MaterialCommunityIcons name="city" size={24} color="#a51133" /> City</Text>
        <TextInput
          style={styles.input}
          placeholder="Where do you live?"
          value={data.city}
          onChangeText={val => handleDataChange(val.toUpperCase(), "city")}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text><MaterialCommunityIcons name="numeric" size={24} color="3a51133" /> Quantity</Text>
        <TextInput
          style={styles.input}
          placeholder="How many items?"
          inputMode="numeric"
          value={data.quantity}
          onChangeText={val => handleDataChange(Number(val), "quantity")}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text><MaterialCommunityIcons name="truck-delivery" size={24} color="3a51133" /> Fast Delivery</Text>
        <Checkbox style={styles.checkbox} value={data.fastDelivery} onValueChange={val => handleDataChange(val, "fastDelivery")} />
      </View>
      <View style={styles.inputGroup}>
        <Text><MaterialCommunityIcons name="receipt-text" size={24} color="#a51133" /> Description</Text>
        <TextInput
          style={styles.input}
          placeholder="Describe your product?"
          multiline
          numberOfLines={3}
          value={data.desc}
          onChangeText={val => handleDataChange(val, "desc")}
        />
      </View>
      <Button title="Add" onPress={handleSubmit} />
      
    </View>
  )
};

export default FindProduct;

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#a1a1a1",
    padding: 5,
    borderRadius: 5
  },
  inputGroup: {
    marginBottom: 10
  }
})