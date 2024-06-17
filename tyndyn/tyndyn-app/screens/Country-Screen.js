import React from 'react';
import { View, Text } from 'react-native';

const CountryScreen = ({ continent }) => {
  // Aqui você pode mapear o JSON para encontrar os países do continente selecionado
  // Supondo que seu JSON esteja disponível como uma constante ou importado de um arquivo
  const countries = [
    {
      continent: 'África',
      countries: [
        'África do Sul',
        'Nigéria',
        'Egito',
        'Quênia',
        'Gana',
        'Camarões',
        'Argélia',
        'Marrocos',
        'Tanzânia',
        'Etiópia',
        'Angola',
        'Uganda',
      ],
    },
    // ... Outros continentes
  ];

  // Encontrar os países do continente selecionado
  const countriesOfContinent = countries.find((c) => c.continent === continent)?.countries || [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{continent}</Text>
      {countriesOfContinent.map((country, index) => (
        <Text key={index}>{country}</Text>
      ))}
    </View>
  );
};

export default CountryScreen;
