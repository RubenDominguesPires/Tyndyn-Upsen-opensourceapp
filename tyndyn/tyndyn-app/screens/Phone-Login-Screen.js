import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import styles from './screenStyles/phone-login-styles';

const PhoneLoginScreen = () => {
  return (
    <View style={styles.container}>
      <Text>Cuál es tu número?</Text>
      <Text>Protegemos nuestra comunidad garantizando que cada perfil en Tyndyn es real.</Text>
    </View >
  );
};

export default PhoneLoginScreen;
