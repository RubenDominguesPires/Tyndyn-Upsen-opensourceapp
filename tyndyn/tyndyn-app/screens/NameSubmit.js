import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";
import styles from './screenStyles/NameSubmit-Style';

const NameSubmit = () => {
  const [name, setName] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>¿Cómo te llamas?</Text>
      <Text style={styles.text}>Ten en cuenta que no podrás cambiarlo más adelante.</Text>
      <View>
        <Text style={{ marginLeft: 8 }}>
          Nombre
        </Text>
        <TextInput
          style={styles.input}
          value={name}
          keyboardType="default"
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChangeText={setName}
        />
      </View>
    </View>
  );
};

export default NameSubmit;
