import React from "react";
import { 
  SafeAreaView,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  View,
   } from "react-native";
import SearchFunc from "@/components/Search";
import myData from "../../assets/data/myData.json";
import ProductCard from "../../components/ProductCard";


function App() {

  const renderProduct = ({item}) => <ProductCard Products = {item} />;

  return(
    <SafeAreaView style = {styles.container}>
      <Text style = {styles.text}>JOSEPH STORE</Text>
      <SearchFunc></SearchFunc>
      <FlatList 
        horizontal = {false}
        keyExtractor={item => item.id.toString()}
        data={myData}
        renderItem={renderProduct}
        numColumns={2}
        columnWrapperStyle= {{justifyContent: 'space-between'}}
      />      
      
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: 'white',
  },
  text:{
    color:'purple',
    fontWeight:'bold',
    margin:15,
    fontSize:30,
  },


})



export default App;

