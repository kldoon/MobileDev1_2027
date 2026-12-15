import { View } from "react-native";

import AddProduct from '../components/AddProduct.jsx';

const AddProductScreen = (props) => {

  return (
    <View>
      <AddProduct newProduct={props.handleNewProduct} />
    </View>
  )
}

export default AddProductScreen;
