import {View,Text,TextInput,TouchableOpacity,StyleSheet} from 'react-native';
import { Titulo } from '../Components/Titulo';


//criei o função principal!!
export function Contatos(){
    return(
       
        <View style={styles.container}>

            <Titulo/>
            <View style={styles.inserir}>
            <TextInput placeholder='nome..'  />
            <TextInput placeholder='email..' />
            <TextInput placeholder='digite alguma mensagem..' />
            </View>
            <TouchableOpacity style={styles.botao}>

            <Text style={styles.textbotao}>Enviar</Text>

            </TouchableOpacity>

        </View>



    );
}

const styles=StyleSheet.create({
container:{
    backgroundColor:'white',
    alignItems:'center',
    gap:30
    
    
},
inserir:{
fontWeight:'20',
gap:20

},
botao:{
backgroundColor:'black',
alignItems:'center',
width:60,
},
textbotao:{
color:'white'
},


});