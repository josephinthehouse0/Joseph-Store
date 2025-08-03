import { StyleSheet, Dimensions } from "react-native";

export default StyleSheet.create({
    container:{
        flex:1,
        margin: 10,
        backgroundColor: '#f5f5f5',
        borderRadius: 10,
        height:Dimensions.get('window').height /2.5,
        width:Dimensions.get('window').width /2.5,
        
    },
    image:{
        flex: 1,
        width: undefined,
        height: undefined,
        margin:5,

        borderRadius:20,
    },
    inStock:{
        fontWeight:'bold',
        fontSize:12,
        margin:10,
        color:'red',
    },
    title:{
        fontWeight: 'bold',
        fontSize: 18,
        marginLeft:10,

    },
    price:{
        fontSize:15,
        marginTop:5,
        marginLeft:10,
    },
    inner_container:{
        padding: 3,
    }
})