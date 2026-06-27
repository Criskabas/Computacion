import React from 'react';
import {
 View,
 Text,
 TouchableOpacity,
 StyleSheet
} from 'react-native';
import { RemoveUserLocalUseCase } from '../../../domain/useCases/userLocal/RemoveUserLocal';
import { useNavigation } from '@react-navigation/native';

export const MenuScreen = () => {

const navigation:any = useNavigation();

const cerrarSesion = async()=>{

  await RemoveUserLocalUseCase();

  navigation.navigate('HomeScreen');

}

 return (
// estilos del menu
<View style={styles.container}>

<Text style={styles.title}>
ApPedidos
</Text>

<TouchableOpacity
style={styles.button}
onPress={()=>navigation.navigate('PedidoScreen')}
>
<Text style={styles.text}>
Nuevo Pedido
</Text>
</TouchableOpacity>


<TouchableOpacity
style={styles.button}
onPress={()=>navigation.navigate('InventarioScreen')}
>
<Text style={styles.text}>
Inventarios
</Text>
</TouchableOpacity>


<TouchableOpacity
style={styles.button}
onPress={()=>navigation.navigate('FacturasScreen')}
>
<Text style={styles.text}>
Facturas
</Text>
</TouchableOpacity>


<TouchableOpacity
style={styles.button}
onPress={()=>navigation.navigate('CotizacionesScreen')}
>
<Text style={styles.text}>
Cotizaciones
</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.button}
onPress={()=>navigation.navigate('AnotacionesScreen')}
>
<Text style={styles.text}>
Anotaciones
</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.logoutButton}
onPress={()=>cerrarSesion()}
>
<Text style={styles.text}>
Cerrar Sesión
</Text>
</TouchableOpacity>

</View>

);

};




const styles = StyleSheet.create({

container:{
flex:1,
padding:20,
backgroundColor:'#F5F7FA'
},

title:{
fontSize:28,
fontWeight:'bold',
marginBottom:40,
color:'#1A365D'
},

button:{
backgroundColor:'#1A365D',
padding:20,
marginBottom:20,
borderRadius:12
},

logoutButton:{
backgroundColor:'#E14D2A',
padding:20,
marginBottom:20,
borderRadius:12
},

text:{
color:'white',
fontSize:18,
textAlign:'center'
}

});