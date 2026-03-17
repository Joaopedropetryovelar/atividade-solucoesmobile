import { StyleSheet, Text, View,Image } from 'react-native';
import { Titulo } from './Components/Titulo';
import { Perfil } from './Views/Perfil';
import { Contatos } from './Views/Contato';

export default function App() {
  return (
    <View style={styles.container}>
    
   


      <Perfil/>

      <Contatos/>

    
     
   

     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    position:'relative'
   
  },
  texto:{
    fontSize:25,

  },
  
   
    
   
   
  
});
