import React, { useEffect } from 'react';
import { Image, ScrollView, Text, ToastAndroid, View } from 'react-native';
import { CustomTextInput } from '../../components/CustomTextInput';
import { RoundedButton } from '../../components/RoundedButton';
import styles from './Styles';
import useViewModel from './ViewModel';

export const RegisterScreen = () => {
  const {
    name,
    lastname,
    phone,
    email,
    sellerId,
    password,
    confirmPassword,
    errorMessage,
    onChange,
    register
  } = useViewModel();

  useEffect(() => {
    if (errorMessage !== '') {
      ToastAndroid.show(errorMessage, ToastAndroid.LONG);
    }
  }, [errorMessage]);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../../../assets/chef.jpg')}
        style={styles.imageBackground}
      />
      <View style={styles.logoContainer}>
        <Image
          source={require('../../../../assets/logo.png')}
          style={styles.logoImage}
        />
        <Text style={styles.logoText}>FOOD APP</Text>
      </View>
      <View style={styles.form}>
        <ScrollView>
          <Text style={styles.formText}>REGISTRATE</Text>
          <CustomTextInput
            image={require('../../../../assets/user.png')}
            placeholder="Nombres"
            keyboardType="default"
            property="name"
            onChangeText={onChange}
            value={name}
          />
          <CustomTextInput
            image={require('../../../../assets/my_user.png')}
            placeholder="Apellidos"
            keyboardType="default"
            property="lastname"
            onChangeText={onChange}
            value={lastname}
          />
          <CustomTextInput
            image={require('../../../../assets/email.png')}
            placeholder="Correo Electronico"
            keyboardType="email-address"
            property="email"
            onChangeText={onChange}
            value={email}
          />
          <CustomTextInput
            image={require('../../../../assets/phone.png')}
            placeholder="Telefono"
            keyboardType="numeric"
            property="phone"
            onChangeText={onChange}
            value={phone}
          />
          <CustomTextInput
            image={require('../../../../assets/user_menu.png')}
            placeholder="ID Vendedor"
            keyboardType="default"
            property="sellerId"
            onChangeText={onChange}
            value={sellerId}
          />
          <CustomTextInput
            image={require('../../../../assets/password.png')}
            placeholder="Contrasena"
            keyboardType="default"
            property="password"
            onChangeText={onChange}
            value={password}
            secureTextEntry={true}
          />
          <CustomTextInput
            image={require('../../../../assets/confirm_password.png')}
            placeholder="Confirmar Contrasena"
            keyboardType="default"
            property="confirmPassword"
            onChangeText={onChange}
            value={confirmPassword}
            secureTextEntry={true}
          />
          <View style={{ marginTop: 10 }}>
            <RoundedButton text="CONFIRMAR" onPress={() => register()} />
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
