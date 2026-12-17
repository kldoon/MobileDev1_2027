
import { useNavigation } from "@react-navigation/native";
import { useEffect, useState } from 'react';
import {
  Text,
  View,
  ScrollView,
  StyleSheet,
  Pressable
} from "react-native";

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import AntDesign from '@expo/vector-icons/AntDesign';

const ProductsListScreen = (props) => {

  // const products = props.products || [];
  const [products, setProducts] = useState(props.products || []);

  const nav = useNavigation();
  const params = props.route.params || {};
  const selectedCategory = params.category;

  useEffect(() => {
    // const selectedCat = params.category;
    // const result = fetchFromDB(selectedCAt);
    // setProduct(result || []);
  }, []);

  useEffect(() => {
    console.log("Hi from Products list");
  }, []);

  // Filter only when a category was selected.
  const filteredProducts = selectedCategory
    ? products.filter(p =>
      p.category?.toLowerCase() === selectedCategory.toLowerCase()
    )
    : products;

  return (
    <View style={styles.container}>

      {/* Header */}

      <View style={styles.header}>

        <Pressable
          style={styles.backButton}
          onPress={() => nav.canGoBack() && nav.goBack()}
        >
          <AntDesign name="arrowleft" size={22} color="#7657E8" />
        </Pressable>

        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Products</Text>
          <Text style={styles.subtitle}>
            {selectedCategory || 'Manage your inventory'}
          </Text>
        </View>

        <View style={styles.countBox}>
          <Text style={styles.countText}>
            {filteredProducts.length}
          </Text>
        </View>

      </View>

      {/* Products */}

      <ScrollView showsVerticalScrollIndicator={false}>

        {filteredProducts.length === 0 ? (

          <View style={styles.emptyBox}>
            <MaterialCommunityIcons
              name="package-variant-closed"
              size={70}
              color="#C7BEDF"
            />

            <Text style={styles.emptyTitle}>No Products Found</Text>

            <Text style={styles.emptySubtitle}>
              Add a new product to see it here.
            </Text>
          </View>

        ) : (

          filteredProducts.map((p, index) => (

            <View style={styles.productCard} key={p.id || index}>

              {/* Product Header */}

              <View style={styles.productHeader}>

                <View style={styles.productIcon}>
                  <MaterialCommunityIcons
                    name="package-variant"
                    size={27}
                    color="#7657E8"
                  />
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.productName}>
                    {p.name}
                  </Text>

                  <Text style={styles.productCity}>
                    <MaterialCommunityIcons
                      name="map-marker"
                      size={13}
                      color="#9993A9"
                    />
                    {' '}{p.city}
                  </Text>
                </View>

                <Text style={styles.productNumber}>
                  #{index + 1}
                </Text>

              </View>

              <View style={styles.divider} />

              {/* Product Details */}

              <View style={styles.detailsRow}>

                <View style={styles.detailBox}>
                  <MaterialCommunityIcons
                    name="numeric"
                    size={19}
                    color="#7657E8"
                  />

                  <Text style={styles.detailLabel}>Quantity</Text>

                  <Text style={styles.detailValue}>
                    {p.quantity}
                  </Text>
                </View>

                <View style={styles.detailBox}>
                  <MaterialCommunityIcons
                    name="truck-delivery"
                    size={19}
                    color="#31A783"
                  />

                  <Text style={styles.detailLabel}>Delivery</Text>

                  <Text style={styles.detailValue}>
                    {p.fastDelivery ? 'Fast' : 'Standard'}
                  </Text>
                </View>

              </View>

              {/* Description */}

              <View style={styles.descriptionBox}>
                <Text style={styles.descriptionTitle}>
                  Description
                </Text>

                <Text style={styles.description}>
                  {p.desc || 'No description available.'}
                </Text>
              </View>

              {/* Delivery Badge */}

              {p.fastDelivery && (

                <View style={styles.fastBadge}>
                  <MaterialCommunityIcons
                    name="lightning-bolt"
                    size={15}
                    color="#168B64"
                  />

                  <Text style={styles.fastText}>
                    Fast Delivery Available
                  </Text>
                </View>

              )}

            </View>

          ))

        )}

        <View style={{ height: 30 }} />

      </ScrollView>

    </View>
  );
};

export default ProductsListScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F4FA',
    padding: 18
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    marginTop: 10
  },

  backButton: {
    width: 43,
    height: 43,
    backgroundColor: '#E9E3FF',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#25213D'
  },

  subtitle: {
    fontSize: 13,
    color: '#9993A9',
    marginTop: 4
  },

  countBox: {
    backgroundColor: '#7657E8',
    width: 40,
    height: 40,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center'
  },

  countText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  },

  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    padding: 17,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 }
  },

  productHeader: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  productIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#F0ECFF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12
  },

  productName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#302B45'
  },

  productCity: {
    fontSize: 12,
    color: '#9993A9',
    marginTop: 5
  },

  productNumber: {
    color: '#AAA5B8',
    fontSize: 12
  },

  divider: {
    height: 1,
    backgroundColor: '#F0EEF5',
    marginVertical: 16
  },

  detailsRow: {
    flexDirection: 'row',
    gap: 12
  },

  detailBox: {
    flex: 1,
    backgroundColor: '#F8F7FC',
    padding: 13,
    borderRadius: 13
  },

  detailLabel: {
    color: '#9993A9',
    fontSize: 11,
    marginTop: 7
  },

  detailValue: {
    color: '#35314A',
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 3
  },

  descriptionBox: {
    marginTop: 16
  },

  descriptionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#35314A',
    marginBottom: 6
  },

  description: {
    fontSize: 13,
    color: '#88849B',
    lineHeight: 20
  },

  fastBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#E3F7EF',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 15,
    gap: 5
  },

  fastText: {
    fontSize: 11,
    color: '#168B64',
    fontWeight: 'bold'
  },

  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#35314A',
    marginTop: 15
  },

  emptySubtitle: {
    color: '#9993A9',
    fontSize: 13,
    marginTop: 8
  }

});
