import React from "react";
import { TextInput, View } from "react-native";
import styles from './Search.style'

const SearchFunc = () => {
    
    
    return (
        <View style = {styles.search_container}>
        <TextInput
        style = {styles.input}
        placeholder="Search..."
        placeholderTextColor={'gray'}
        />
        </View>
    )
        

};

export default SearchFunc;