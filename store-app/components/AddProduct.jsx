import { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Checkbox } from 'expo-checkbox';

const AddProduct = (props) => {

  // This will be printed with every re-render
  // console.log("Hi from Add Products");

  useEffect(() => {
    // This will be printed only with the frist render
    console.log("Hi from Add Products");
  }, []);

  const [errors, setErrors] = useState({});

  const [data, setData] = useState({
    name: "",
    city: "",
    quantity: 1,
    desc: "",
    fastDelivery: false
  });

  useEffect(() => {
    console.log("Quantity has changed!");
    if (data.quantity < 1 || data.quantity >= 100) {
      // console.log("Quantity is invalid");
      setErrors({ ...errors, quantity: 'Quantity is invalid' })
    }
  }, [data.quantity]);

  const handleDataChange = (value, field) => {
    setData({ ...data, [field]: value });
  };

  const handleSubmit = () => {
    if (!data.name.trim() || !data.city.trim()) {
      return;
    }

    props.newProduct({
      ...data,
      quantity: Number(data.quantity) || 0
    });

    setData({
      name: "",
      city: "",
      quantity: "",
      desc: "",
      fastDelivery: false
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <MaterialCommunityIcons
              name="package-variant"
              size={32}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.title}>Add New Product</Text>
          <Text style={styles.subtitle}>
            Fill in the details to add a new product to your store.
          </Text>
        </View>

        <View style={styles.form}>

          <Text style={styles.label}>
            <MaterialCommunityIcons name="package" size={18} color="#7657E8" />
            {'  '}Product Name
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter product name"
            placeholderTextColor="#999"
            value={data.name}
            onChangeText={val => handleDataChange(val, "name")}
            maxLength={30}
          />

          <Text style={styles.label}>
            <MaterialCommunityIcons name="city" size={18} color="#7657E8" />
            {'  '}City
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your city"
            placeholderTextColor="#999"
            value={data.city}
            onChangeText={val => handleDataChange(val.toUpperCase(), "city")}
          />

          <Text style={styles.label}>
            <MaterialCommunityIcons name="numeric" size={18} color="#7657E8" />
            {'  '}Quantity
          </Text>

          <TextInput
            style={{ ...styles.input, borderColor: errors.quantity ? 'red' : '#E6E3EF' }}
            placeholder="Enter quantity"
            placeholderTextColor="#999"
            keyboardType="numeric"
            value={data.quantity}
            onChangeText={val => handleDataChange(val, "quantity")}
          />
          {errors.quantity ? <Text style={{ color: 'red' }}>{errors.quantity}</Text> : null}

          <Text style={styles.label}>
            <MaterialCommunityIcons name="receipt-text" size={18} color="#7657E8" />
            {'  '}Description
          </Text>

          <TextInput
            style={[styles.input, styles.description]}
            placeholder="Describe your product..."
            placeholderTextColor="#999"
            multiline
            numberOfLines={4}
            value={data.desc}
            onChangeText={val => handleDataChange(val, "desc")}
          />

          <View style={styles.deliveryBox}>
            <View style={styles.deliveryInfo}>
              <MaterialCommunityIcons
                name="truck-fast"
                size={28}
                color="#7657E8"
              />

              <View>
                <Text style={styles.deliveryTitle}>Fast Delivery</Text>
                <Text style={styles.deliverySubtitle}>
                  Enable express shipping
                </Text>
              </View>
            </View>

            <Checkbox
              value={data.fastDelivery}
              onValueChange={val => handleDataChange(val, "fastDelivery")}
              color={data.fastDelivery ? "#7657E8" : undefined}
            />
          </View>

          <Pressable
            style={styles.addButton}
            onPress={handleSubmit}
          >
            <MaterialCommunityIcons
              name="plus-circle-outline"
              size={22}
              color="#FFFFFF"
            />
            <Text style={styles.buttonText}>Add Product</Text>
          </Pressable>

        </View>

      </ScrollView>
    </KeyboardAvoidingView >
  );
};

export default AddProduct;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F4FA',
    padding: 20
  },

  header: {
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 25
  },

  headerIcon: {
    backgroundColor: '#7657E8',
    width: 75,
    height: 75,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#25213D'
  },

  subtitle: {
    color: '#88849B',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center'
  },

  form: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 22,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 }
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#35314A',
    marginBottom: 9,
    marginTop: 15
  },

  input: {
    borderWidth: 1,
    borderColor: '#E6E3EF',
    backgroundColor: '#FAF9FD',
    padding: 14,
    borderRadius: 12,
    fontSize: 15,
    color: '#25213D',
    outlineWidth: 0
  },

  description: {
    height: 100,
    textAlignVertical: 'top'
  },

  deliveryBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F5F2FF',
    padding: 15,
    borderRadius: 14,
    marginTop: 22
  },

  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },

  deliveryTitle: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#35314A'
  },

  deliverySubtitle: {
    fontSize: 12,
    color: '#88849B',
    marginTop: 3
  },

  addButton: {
    backgroundColor: '#7657E8',
    padding: 16,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 25,
    elevation: 3
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  }

});