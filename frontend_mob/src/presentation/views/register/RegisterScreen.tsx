import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Image,
KeyboardAvoidingView, Platform } from 'react-native';
import useRegisterViewModel from './ViewModel';
const RegisterScreen = () => {
const { name, lastname, email, phone, password, confirmPassword, onChange, register,
errorMessage } = useRegisterViewModel();
return (
<KeyboardAvoidingView
behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
style={styles.container}
>
<ScrollView contentContainerStyle={styles.scrollContainer}
showsVerticalScrollIndicator={false}>
<View style={styles.headerContainer}>
<Image
source={require('../../assets/logo.png')}
style={styles.logo}
/>
<Text style={styles.headerTitle}>REGISTRO</Text>
</View>
<View style={styles.formContainer}>
{errorMessage !== '' && (
<Text style={styles.errorText}>{errorMessage}</Text>
)}
<View style={styles.inputContainer}>
<TextInput

style={styles.input}
placeholder="Nombre"
placeholderTextColor="#aaaaaa"
value={name}
onChangeText={(text) => onChange('name', text)}
/>
</View>
<View style={styles.inputContainer}>
<TextInput
style={styles.input}
placeholder="Apellido"
placeholderTextColor="#aaaaaa"
value={lastname}
onChangeText={(text) => onChange('lastname', text)}
/>
</View>
<View style={styles.inputContainer}>
<TextInput
style={styles.input}
placeholder="Correo electrónico"
placeholderTextColor="#aaaaaa"
keyboardType="email-address"
autoCapitalize="none"
value={email}
onChangeText={(text) => onChange('email', text)}
/>
</View>
<View style={styles.inputContainer}>
<TextInput
style={styles.input}
placeholder="Teléfono"
placeholderTextColor="#aaaaaa"
keyboardType="numeric"
value={phone}
onChangeText={(text) => onChange('phone', text)}
/>

</View>
<View style={styles.inputContainer}>
<TextInput
style={styles.input}
placeholder="Contraseña"
placeholderTextColor="#aaaaaa"
secureTextEntry
value={password}
onChangeText={(text) => onChange('password', text)}
/>
</View>
<View style={styles.inputContainer}>
<TextInput
style={styles.input}
placeholder="Confirmar Contraseña"
placeholderTextColor="#aaaaaa"
secureTextEntry
value={confirmPassword}
onChangeText={(text) => onChange('confirmPassword', text)}
/>
</View>
<TouchableOpacity style={styles.button} onPress={register}>
<Text style={styles.buttonText}>REGISTRARSE</Text>
</TouchableOpacity>
</View>
</ScrollView>
</KeyboardAvoidingView>
);
};
const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: '#ffffff',
},
scrollContainer: {

flexGrow: 1,
justifyContent: 'center',
paddingHorizontal: 25,
paddingVertical: 40,
},
headerContainer: {
alignItems: 'center',
marginBottom: 30,
},
logo: {
width: 100,
height: 100,
resizeMode: 'contain',
marginBottom: 15,
},
headerTitle: {
fontSize: 26,
fontWeight: 'bold',
color: '#333333',
letterSpacing: 1,
},
formContainer: {
width: '100%',
},
inputContainer: {
width: '100%',
backgroundColor: '#f1f3f5',
borderRadius: 10,
marginBottom: 15,
paddingHorizontal: 15,
height: 50,
justifyContent: 'center',
borderWidth: 1,
borderColor: '#e2e8f0',
},
input: {
fontSize: 16,
color: '#333333',
},

button: {
width: '100%',
backgroundColor: '#0056b3',
height: 50,
borderRadius: 10,
justifyContent: 'center',
alignItems: 'center',
marginTop: 15,
elevation: 3,
shadowColor: '#000',
shadowOffset: { width: 0, height: 2 },
shadowOpacity: 0.25,
shadowRadius: 3.84,
},
buttonText: {
color: '#ffffff',
fontSize: 16,
fontWeight: 'bold',
},
errorText: {
color: '#dc3545',
textAlign: 'center',
marginBottom: 15,
fontWeight: '500',
},
});
export default RegisterScreen;