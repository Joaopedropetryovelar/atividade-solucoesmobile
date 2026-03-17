import {View, Text, StyleSheet,Image} from 'react-native';
import { Titulo } from '../Components/Titulo';

export function Perfil(){
    return(
        <View style={styles.container}>
            <Titulo/>
       

        <View style={styles.imagemprincipal}>
         <Image
            source={require('../Sources/perfil.png')}
            style={styles.imagem}
        />
        <Text style={styles.nome}>marco Antônio</Text>
        <Text style={styles.idade}>27 anos</Text>
        <Text style={styles.curso}>informática</Text>
        <Text style={styles.descrisao}>Meu nome é Marco, tenho 27 anos e gosto de exercícios físicos</Text>

        </View>

        <View style={styles.imagenssegundarias}>
            
         <Image
            source={require('../Sources/foto1.jpg')}
            style={styles.imagem}
        />

           <Image
            source={require('../Sources/foto2.jpg')}
            style={styles.imagem}
        />

           <Image
            source={require('../Sources/foto3.jpg')}
            style={styles.imagem}
        />

           <Image
            source={require('../Sources/foto4.jpg')}
            style={styles.imagem}
        />

        </View>


        </View>
    );
}

const styles=StyleSheet.create({
container:{
flex:1,
backgroundColor:'white',


},
imagem:{
    width:150,
    height:150,
},
imagemprincipal:{
    alignItems:'center',
  
},

imagenssegundarias:{
    justifyContent:'space-around',
    flexDirection:"row",
    flexWrap:'wrap'
},
nome:{
fontWeight:'bold',
fontSize:22
},
idade:{
fontSize:15
},
curso:{
fontSize:15
},
descrisao:{
    fontSize:15
}



});