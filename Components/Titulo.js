import {View, Text, StyleSheet} from 'react-native';


export function Titulo(){
    return(
        <View style={styles.container}>
        <Text style={styles.texto}>Titulo da prova</Text>
        </View>
    );
}

const styles=StyleSheet.create({
container:{
backgroundColor:'white',
alignItems:'center'

},
texto:{
fontSize:30,
color:'orange',
marginBottom:10

},

});