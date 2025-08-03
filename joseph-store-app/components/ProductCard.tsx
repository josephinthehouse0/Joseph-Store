import React from "react";
import{View,Text,Image} from "react-native";
import styles from './ProductCard.style';


const ProductCard = (props:any) => {
    return(

        <View style = {styles.container}>

            <Image style ={styles.image} resizeMode="stretch" source = {{uri: props.Products.imageUrl}} />
            <View style = {styles.inner_container} />
            <Text style = {styles.title}>{props.Products.title}</Text>
            <Text style = {styles.price}>{props.Products.price}</Text>
            <Text style={styles.inStock} >{props.Products.inStock ? "" : "STOKTA YOK"}</Text>
        </View>
    );
};

export default ProductCard;
