import React, { useState } from "react";
import { View, Text, TextInput, Button, TouchableOpacity, TouchableWithoutFeedback, Keyboard } from "react-native";
import styles from './screenStyles/NameSubmit-Style';
import { ProgressBar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome';

const NameSubmit = () => {
  const [name, setName] = useState('');
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [step, setStep] = useState(1);
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleNext = () => {
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    // Perform form submission logic
    console.log("Form submitted with name:", name);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        {step === 1 && (
          <View style={styles.column}>
            <ProgressBar progress={0.15} theme={{ colors: { primary: 'black' } }} style={{ marginTop: 20 }} />
            <Text style={styles.title}>¿Cómo te llamas?</Text>
            <Text style={styles.text}>Ten en cuenta que no podrás cambiarlo más adelante.</Text>
            <Text style={{ marginLeft: 8 }}>Nombre</Text>
            <View>
              <TextInput
                style={styles.input}
                value={name}
                keyboardType='default'
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChangeText={setName}
              />
              <View style={styles.bottomBorder} />
            </View>
            <View style={styles.subtitle_container}>
              <Icon name="eye" style={styles.EyeIcon} />
              <Text style={styles.subtitle}>Este aparecerá en tu perfil.</Text>
              <TouchableOpacity onPress={handleNext} >
                <View style={styles.circle}>
                  <Icon name="check" />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        )}
        {step === 2 && (
          <View style={styles.column}>
            <ProgressBar progress={0.40} theme={{ colors: { primary: 'black' } }} style={{ marginTop: 20 }} />
            <Text style={styles.title}>¿Cuál es tu fecha de nacimiento?</Text>
            <View style={styles.row}>
              <View style={styles.column}>
                <Text style={{ marginLeft: 15 }}>Dia</Text>
                <TextInput
                  style={[styles.date_page2, styles.date1_page2]}
                  placeholder='DD'
                  placeholderTextColor={'#999999'}
                  value={day}
                  keyboardType='number-pad'
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  onChangeText={setDay}
                  maxLength={2}
                />
              </View>
              <View style={styles.column}>
                <Text style={{ marginLeft: 15 }}>Mes</Text>
                <TextInput
                  style={[styles.date_page2, styles.date2_page2]}
                  placeholder='MM'
                  placeholderTextColor={'#999999'}
                  value={month}
                  keyboardType='number-pad'
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  onChangeText={setMonth}
                  maxLength={2}
                />
              </View>
              <View style={styles.column}>
                <Text style={{ marginLeft: 15 }}>Año</Text>
                <TextInput
                  style={[styles.date_page2, styles.date3_page2]}
                  placeholder='AAAA'
                  placeholderTextColor={'#999999'}
                  value={year}
                  keyboardType='number-pad'
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  onChangeText={setYear}
                  maxLength={4}
                />
              </View>
            </View>
            <Button title="Previous" onPress={handlePrevious} />
          </View>
        )}
        {step === 3 && (
          <View style={styles.column}>
            <Text>Teste</Text>
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
};

export default NameSubmit;
