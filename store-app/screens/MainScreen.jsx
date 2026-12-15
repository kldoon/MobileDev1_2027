
import { useNavigation } from "@react-navigation/native";

import {
  StyleSheet,
  ScrollView,
  Text,
  View,
  Image,
  Pressable
} from 'react-native';

import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import icon from '../assets/icon.jpg';

const MainScreen = () => {

  const nav = useNavigation();

  const categories = [
    {
      name: 'Electronics',
      icon: 'laptop',
      color: '#E9E3FF',
      iconColor: '#7657E8'
    },
    {
      name: 'Clothing',
      icon: 'tshirt-crew',
      color: '#FFE9ED',
      iconColor: '#E75B83'
    },
    {
      name: 'Toys',
      icon: 'teddy-bear',
      color: '#FFF0D9',
      iconColor: '#E8A23A'
    }
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* Header */}

      <View style={styles.header}>

        <Pressable
          onPress={() => console.log('Logo clicked')}
          style={styles.logoBox}
        >
          <MaterialCommunityIcons
            name="store"
            size={30}
            color="#FFFFFF"
          />
        </Pressable>

        <View style={styles.headerText}>
          <Text style={styles.welcome}>Welcome to</Text>
          <Text style={styles.title}>Store App</Text>
        </View>

        <Image source={icon} style={styles.profile} />

      </View>

      {/* Welcome Banner */}

      <View style={styles.banner}>

        <View style={{ flex: 1 }}>
          <Text style={styles.bannerTitle}>
            Everything{'\n'}You Need!
          </Text>

          <Text style={styles.bannerSubtitle}>
            Manage your products easily.
          </Text>

          <Pressable
            style={styles.bannerButton}
            onPress={() => nav.navigate("AddProduct")}
          >
            <Text style={styles.bannerButtonText}>Get Started</Text>
            <AntDesign name="arrowright" size={16} color="#7657E8" />
          </Pressable>
        </View>

        <MaterialCommunityIcons
          name="shopping-outline"
          size={95}
          color="#D8CCFF"
        />

      </View>

      {/* Quick Actions */}

      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <View style={styles.actions}>

        <Pressable
          style={styles.actionCard}
          onPress={() => nav.navigate("AddProduct")}
        >
          <View style={[styles.actionIcon, { backgroundColor: '#E9E3FF' }]}>
            <MaterialCommunityIcons
              name="plus-box"
              size={30}
              color="#7657E8"
            />
          </View>

          <Text style={styles.actionTitle}>Add Product</Text>
          <Text style={styles.actionSubtitle}>Create new item</Text>
        </Pressable>

        <Pressable
          style={styles.actionCard}
          onPress={() => nav.navigate("ProductsList")}
        >
          <View style={[styles.actionIcon, { backgroundColor: '#E1F5EF' }]}>
            <MaterialCommunityIcons
              name="view-grid"
              size={30}
              color="#31A783"
            />
          </View>

          <Text style={styles.actionTitle}>Products List</Text>
          <Text style={styles.actionSubtitle}>Browse products</Text>
        </Pressable>

      </View>

      {/* Categories */}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <Text style={styles.seeAll}>Explore</Text>
      </View>

      {categories.map((category, index) => (

        <Pressable
          key={index}
          style={styles.categoryCard}
          onPress={() => nav.navigate("ProductsList", {
            categroy: category.name
          })}
        >

          <View style={[
            styles.categoryIcon,
            { backgroundColor: category.color }
          ]}>
            <MaterialCommunityIcons
              name={category.icon}
              size={27}
              color={category.iconColor}
            />
          </View>

          <Text style={styles.categoryName}>
            {category.name}
          </Text>

          <AntDesign
            name="right"
            size={18}
            color="#AAA5B8"
          />

        </Pressable>

      ))}

      {/* Extra Information */}

      <View style={styles.infoCard}>
        <MaterialCommunityIcons
          name="lightbulb-on-outline"
          size={25}
          color="#E8A23A"
        />

        <View style={{ flex: 1 }}>
          <Text style={styles.infoTitle}>Store Tip</Text>
          <Text style={styles.infoText}>
            Keep your product descriptions clear and updated!
          </Text>
        </View>
      </View>

      {nav.canGoBack() && (
        <Pressable style={styles.backButton} onPress={() => nav.goBack()}>
          <AntDesign name="arrowleft" size={18} color="#7657E8" />
          <Text style={styles.backText}>Go Back</Text>
        </Pressable>
      )}

      <View style={{ height: 30 }} />

    </ScrollView>
  );
};

export default MainScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F4FA',
    padding: 20
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    marginTop: 10
  },

  logoBox: {
    width: 52,
    height: 52,
    backgroundColor: '#7657E8',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center'
  },

  headerText: {
    flex: 1,
    marginLeft: 12
  },

  welcome: {
    color: '#9993A9',
    fontSize: 13
  },

  title: {
    color: '#25213D',
    fontWeight: 'bold',
    fontSize: 22
  },

  profile: {
    width: 48,
    height: 48,
    borderRadius: 24
  },

  banner: {
    backgroundColor: '#35275F',
    borderRadius: 22,
    padding: 22,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30
  },

  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    lineHeight: 32
  },

  bannerSubtitle: {
    color: '#D4CDEB',
    fontSize: 12,
    marginTop: 8
  },

  bannerButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    marginTop: 18
  },

  bannerButtonText: {
    color: '#7657E8',
    fontWeight: 'bold',
    fontSize: 12
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#25213D',
    marginBottom: 15
  },

  actions: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 30
  },

  actionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 15,
    elevation: 3
  },

  actionIcon: {
    width: 55,
    height: 55,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14
  },

  actionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#35314A'
  },

  actionSubtitle: {
    fontSize: 11,
    color: '#9993A9',
    marginTop: 5
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  seeAll: {
    color: '#7657E8',
    fontWeight: 'bold',
    fontSize: 13
  },

  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2
  },

  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center'
  },

  categoryName: {
    flex: 1,
    marginLeft: 15,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#35314A'
  },

  infoCard: {
    backgroundColor: '#FFF8E9',
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 15
  },

  infoTitle: {
    fontWeight: 'bold',
    color: '#493B25',
    fontSize: 14
  },

  infoText: {
    color: '#8D7C60',
    fontSize: 12,
    marginTop: 4
  },

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 8
  },

  backText: {
    color: '#7657E8',
    fontWeight: 'bold'
  }

});
