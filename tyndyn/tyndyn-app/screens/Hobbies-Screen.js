import React, { startTransition, useState } from "react";
import { View, Text, TextInput, Button, TouchableOpacity, TouchableWithoutFeedback, Keyboard, Switch, ScrollView } from "react-native";
import styles from './screenStyles/Hobbies-Style';
import { ProgressBar } from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome';
import { CheckBox, Icon as RNEIcon } from '@rneui/themed';

const Hobbies = () => {

  //PAGE 1
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);
  const [step, setStep] = useState(1);

  //PAGE 3
  const [check1, setCheck1] = useState(false);
  const [check2, setCheck2] = useState(false);
  const [check3, setCheck3] = useState(false);
  const [check4, setCheck4] = useState(false);
  const [check5, setCheck5] = useState(false);
  const [check6, setCheck6] = useState(false);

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

  return (
    <View style={styles.container}>
      {step === 1 && (
        <View style={styles.column}>
          <ProgressBar progress={0.30} theme={{ colors: { primary: 'black' } }} style={{ marginTop: 20, marginBottom: 20 }} />
          <ScrollView>
            <View style={styles.container2}>
              <View style={styles.row}>
                <Text style={styles.title}>
                  Tu vida
                </Text>
                <Text style={styles.subtitle}>
                  Elige <Text style={{ fontWeight: '600' }}>hast 3</Text> para hacer amistades con{"\n"}
                  <Text style={{ fontWeight: '600' }}>experiencias en común.</Text>
                </Text>
              </View>
              <View style={styles.row}>
                <View style={styles.switch}>
                  <Switch
                    trackColor={{ true: 'black' }}
                    thumbColor={isEnabled ? 'white' : 'white'}
                    ios_backgroundColor="black"
                    onValueChange={toggleSwitch}
                    value={isEnabled}
                  />
                  <Text style={{ fontSize: 13, marginLeft: 10 }}>Mostar en mi perfil</Text>
                </View>
              </View>
            </View>
            <View style={styles.row}>
              <View style={styles.HobbieContainer}>
                <View style={styles.row_Hobbies_Box /*VIAJES*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Viajes
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        👋 Recién llegada
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🌎 Vivo en el extranjero
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🌎 He cambiado de país
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🌎 Viajando
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*ESTUDIOS*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Estudios
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎓 En la universidad
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎓 Estudios universitarios
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎓 Me acabo de graduar
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📚 Volviendo a estudiar
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💼 Trabajo y estudio
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎓 Título de postgrado
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🌎 Año sabático
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🌎 Estudiando fuera
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*TRABAJO*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Trabajo
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💻 Mi carrera es lo primero
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎉 Nuevo trabajo
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💻 Primer trabajo
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        ↔️ Cambiando de empleo
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💻 Cambio de profesión
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎖️ Militar
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏠 Me ocupo de mis hijos
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💻 Tengo hijos y trabajo
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*CASA y HOGAR*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Casa y hogar
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏠 Comparto casa
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏠 Echando raíces
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏠 Comprando una casa
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🔑 Me estreno como proprietaria
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏠 Vivo con mi familia
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏠 Vivo con mi pareja
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*LGBTQIA+*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      LGBTQIA+
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏳️‍🌈 Explorando mi identidad
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏳️‍🌈 Lider de la comuninad
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏳️‍🌈 En transición
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏳️‍🌈 Fuera del armario
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏳️‍🌈 En cuestionamiento
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*VIDA FAMILIAR*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Vida familiar
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💖 Gestando
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💖 Madre reciente
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💖 Con hijos pequeños
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💖 Con hijos adolescentes
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💖 Nido vacío
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💖 Quiero formar una familia
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💖 En tratamiento de fertilidad
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💖 En processo de adopción
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*AMOR PROPRIO*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Amor propio
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        ✨ Empezar de cero
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💫 Explorarando mi cultura
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💫 Disfruto de cada momento
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💫 Vida sobria
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💫 Mejorando mi vida
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        😍 Positivismo corporal
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💫 Voy a terapia
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💫 Explorando la espiritualidad
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
          <View style={styles.row}>
            <View style={styles.submit}>
              <View style={[styles.column_submit, styles.column_submit1]}>
                <TouchableOpacity>
                  <Text>Omitir</Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.column_submit, styles.column_submit2]}>
                <Text style={{ fontSize: 17 }}>
                  0/3 seleccionados
                </Text>
              </View>
              <View style={[styles.column_submit, styles.column_submit3]}>
                <TouchableOpacity onPress={handleNext}>
                  <View style={[styles.circle]}>
                    <Icon name="check" />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      )}
      {step === 2 && (
        <View style={styles.column}>
          <ProgressBar progress={0.50} theme={{ colors: { primary: 'black' } }} style={{ marginTop: 20, marginBottom: 20 }} />
          <ScrollView>
            <View style={styles.container2}>
              <View style={styles.row}>
                <Text style={styles.title}>
                  Tus intereses
                </Text>
                <Text style={styles.subtitle}>
                  Elige <Text style={{ fontWeight: '600' }}>hast 5</Text> para hacer amistades con{"\n"}
                  <Text style={{ fontWeight: '600' }}>intereses en común.</Text>
                  <Text>
                    Aparecerán en tu{"\n"}
                    perfil.
                  </Text>
                </Text>
              </View>
            </View>
            <View style={styles.row}>
              <View style={styles.HobbieContainer}>
                <View style={styles.row_Hobbies_Box /*CREATIVIDAD*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Creatividad
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎨 Arte
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        ✏️ Diseño
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💄 Maquillaje
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📷 Fotografia
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        ✍️ Escribir
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎤 Cantar
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💃 Bailar
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📎 Manualidades
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📼 Hacer videos
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*DESPORTE y FITNESS*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Desporte y fitness
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏸 Bádminton
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🚴 Ciclismo
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏋️ Gimnasio
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💪 HIIT
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        👟 Senderismo
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🐎 Montar a caballo
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🤸 Pilates
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🧗 Escalada
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*SALIDAS*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Salidas
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎟️ Conciertos
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎙️ Monólogos
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎊 Festivales
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏛️ Museos y exposiciones
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎭 Teatro
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🕺 Discotecas
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🍻 Bares
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📖 Clubs de lectura
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*Cine*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Cine
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 Comedia
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 Drama
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 Terror
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 Fantasía
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 Ciencia ficción
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 Comedia romántica
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 Bollywood
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 Indie
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 Acción
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 K-dramas
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*MÚSICA*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Música
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎵 Hip-Hop
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎵 Rock
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎵 Electrónica
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎵 R&B
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎵 Clásica
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎵 Country
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎵 Jazz
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎵 Soul
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*MASCOTAS*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Mascotas
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🐶 Perros
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🐱 Gatos
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🐇 Conejos
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🐦 Pájaros
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🐍 Serpientes
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🦎 Lagartijas
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🐢 Tortugas
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🐟 Peces
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🐹 Hámsters
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🐴 Caballos
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*ACTIVISMO SOCIAL y ALIANZAS*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Activismo social y alianzas
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏳️‍🌈 Derechos LGBTQ+
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🖤 Black Lives Matter
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💛 Feminismo
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        ☑️ Derecho al voto
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📜 Derechos humanos
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🌎 Medio ambiente
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🚫 Stop Asian Hate
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        ♻️ Ecologista
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🌳 Sostenibilididad
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*ESPIRITUALIDADS*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Espiritualidad
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💫 Astrologia
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🧲 Ley de la atracción
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🔮 Espiritual
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🧹 Brujería
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*QUEDARSE EN CASA*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Quedarse en casa
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎲 Juegos de mesa
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🌱 Jardinería
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎮 Videojuegos
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📺 Veer la tele
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🚬 Fumar
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🍿 Noches de cine
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        📚 Leer
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*VIAJES*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Viajes
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏖️ Playa
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏕️ Acampada
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎒 Turismo mochilero
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🛣️ Viajes por carretera
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🌆 Viajes urbanas
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🏠 Escapadas al campo
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🎣 Pesca
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*RASGOS de PERSONALIDAD*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Rasgos de personalidad
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💙 Leal
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💙 Divertida
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💙 Alegre
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💙 Persona tranquila
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💙 Carismática
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💙 Encatadora
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💙 Relajada
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💙 Enérgica
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.row_Hobbies_Box /*BIEN ESTAR*/}>
                  <View style={styles.row_Hobbie_title}>
                    <Text style={styles.title2}>
                      Bienestar
                    </Text>
                  </View>
                  <View style={styles.row_Hobbie_content}>
                    {/* CONTEUDO */}
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        👃Aromaterapia
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        👂ASMR
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        ✌️ Meditación
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🌿 Naturaleza
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🥬 Productos biológicos
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        💆‍♂️ Autocuidado
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🛁 Findes de spa
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.HobbieSelect}>
                      <Text>
                        🖋️ Llevar un diario
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
          <View style={styles.row}>
            <View style={styles.submit}>
              <View style={[styles.column_submit, styles.column_submit1]}>
                <TouchableOpacity>
                  <Text>Omitir</Text>
                </TouchableOpacity>
              </View>
              <View style={[styles.column_submit, styles.column_submit2]}>
                <Text style={{ fontSize: 17 }}>
                  0/5 seleccionados
                </Text>
              </View>
              <View style={[styles.column_submit, styles.column_submit3]}>
                <TouchableOpacity onPress={handleNext}>
                  <View style={[styles.circle]}>
                    <Icon name="check" />
                  </View>
                </TouchableOpacity>
              </View>
              <Button title="Previous" onPress={handlePrevious} />
            </View>
          </View>
        </View>
      )}
      {step === 3 && (
        <View>
          <ProgressBar progress={0.75} theme={{ colors: { primary: 'black' } }} style={{ marginTop: 20, marginBottom: 20 }} />
          <View style={styles.column_page3}>
            <View style={styles.container2_page3}>
              <Icon name="heart-o" style={styles.iconheart} />
              <View style={styles.row}>
                <Text style={[styles.title, { marginTop: 20 }]}>
                  Situación{"\n"}
                  sentimental
                </Text>
                <Text style={styles.subtitle_page3}>
                  Puedes cambiar esto más tarde.{"\n"}
                  Aparecerá en tu perfil.
                </Text>
              </View>
            </View>
            <ScrollView>
              <View style={styles.row}>
                <View style={styles.Box}>
                  <View style={styles.row}>
                    <View style={styles.Box}>
                      <CheckBox
                        center
                        iconRight
                        title="Soltera"
                        checked={check1}
                        onPress={() => setCheck1(!check1)}
                        containerStyle={styles.CheckBox}
                        checkedColor="black"   // Define a cor do ícone quando está marcado
                        uncheckedColor="black" // Define a cor do ícone quando está desmarcado
                        textStyle={styles.CheckBoxText}
                      />
                    </View>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.Box}>
                      <CheckBox
                        center
                        iconRight
                        title="En una relación"
                        checked={check2}
                        onPress={() => setCheck2(!check2)}
                        containerStyle={styles.CheckBox}
                        checkedColor="black"   // Define a cor do ícone quando está marcado
                        uncheckedColor="black" // Define a cor do ícone quando está desmarcado
                        textStyle={styles.CheckBoxText}
                      />
                    </View>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.Box}>
                      <CheckBox
                        center
                        iconRight
                        title="Comprometida"
                        checked={check3}
                        onPress={() => setCheck3(!check3)}
                        containerStyle={styles.CheckBox}
                        checkedColor="black"   // Define a cor do ícone quando está marcado
                        uncheckedColor="black" // Define a cor do ícone quando está desmarcado
                        textStyle={styles.CheckBoxText}
                      />
                    </View>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.Box}>
                      <CheckBox
                        center
                        iconRight
                        title="Casada"
                        checked={check4}
                        onPress={() => setCheck4(!check4)}
                        containerStyle={styles.CheckBox}
                        checkedColor="black"   // Define a cor do ícone quando está marcado
                        uncheckedColor="black" // Define a cor do ícone quando está desmarcado
                        textStyle={styles.CheckBoxText}
                      />
                    </View>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.Box}>
                      <CheckBox
                        center
                        iconRight
                        title="Es complicado"
                        checked={check5}
                        onPress={() => setCheck5(!check5)}
                        containerStyle={styles.CheckBox}
                        checkedColor="black"   // Define a cor do ícone quando está marcado
                        uncheckedColor="black" // Define a cor do ícone quando está desmarcado
                        textStyle={styles.CheckBoxText}
                      />
                    </View>
                  </View>
                  <View style={styles.row}>
                    <View style={styles.Box}>
                      <CheckBox
                        center
                        iconRight
                        title="Divorciada"
                        checked={check6}
                        onPress={() => setCheck6(!check6)}
                        containerStyle={styles.CheckBox}
                        checkedColor="black"   // Define a cor do ícone quando está marcado
                        uncheckedColor="black" // Define a cor do ícone quando está desmarcado
                        textStyle={styles.CheckBoxText}
                      />
                    </View>
                  </View>
                </View>
              </View>
            </ScrollView>
            <View style={styles.row}>
              <View style={styles.submit}>
                <View style={[styles.column_submit, styles.column_submit1_page3]}>
                  <TouchableOpacity>
                    <Text>Omitir</Text>
                  </TouchableOpacity>
                </View>
                <View style={[styles.column_submit, styles.column_submit3_page3]}>
                  <TouchableOpacity onPress={handleNext}>
                    <View style={[styles.circle]}>
                      <Icon name="check" />
                    </View>
                  </TouchableOpacity>
                </View>
                <Button title="Previous" onPress={handlePrevious} />
              </View>
            </View>
          </View>
        </View>
      )}
      {step === 4 && (
        <View style={styles.column}>
          <View style={styles.container_page4}>
            <View style={styles.row}>
              <View style={styles.circle_page4}>
                <Icon name="clock-o"
                  style={{ fontSize: 40, }}
                />
              </View>
            </View>
            <View style={styles.row}>
              <Text style={styles.title_page4}>
                72 horas para{"\n"}
                conectar
              </Text>
              <Text style={styles.subtitle_page4}>
                Los matches caducan en 72 horas si{"\n"}
                ninguna de las partes intercambia{"\n"}
                ningún mensaje.
              </Text>
            </View>
            <View style={styles.row}>
              <TouchableOpacity style={styles.Button_page4} onPress={handleNext}>
                <Text style={styles.ButtonText_page4}>
                  Entendido
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <Button title="Previous" onPress={handlePrevious} />
        </View>
      )}
      {step === 5 && (
        <View style={styles.column}>
          <View style={styles.container_page5}>
            <View style={styles.row}>
              <Text style={styles.title_page5}>
                SER AMABLE{"\n"}
                ESTÁ{"\n"}
                DE MODA
              </Text>
              <Text style={styles.subtitle_page5}>
                Aquí tratamos a todas la personas{"\n"}
                con amabilidad y respeto; sin importar{"\n"}
                su raza, nacionalidad, etnia, color de{"\n"}
                piel, capacidad, talla, sexo, identidad{"\n"}
                de género u orientación sexual.
              </Text>
              <Text style={styles.subtitle_page5}>
                Para que Tyndyn siga siendo un lugar{"\n"}
                seguro e inclusivo donde hacer{"\n"}
                amistades, te pedimos que sigas{"\n"}
                nuestras <Text style={{ fontWeight: 500, textDecorationLine: 'underline' }}>normas</Text> y seas amable.
              </Text>
            </View>
            <View style={styles.row}>
              <TouchableOpacity style={styles.Button_page5} onPress={handleNext}>
                <Text style={styles.ButtonText_page4}>
                  Acepto
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <Button title="Previous" onPress={handlePrevious} />
        </View>
      )}
      {step === 6 && (
        <View style={styles.column}>
          <View style={styles.container_page6}>
            <View style={styles.row}>
              <View style={styles.circle_page6}>
                <Icon name="lock"
                  style={{ fontSize: 40, }}
                />
              </View>
            </View>
            <View style={styles.row}>
              <Text style={styles.title_page6}>
                Avisos de privacidad
              </Text>
              <View style={{ width: '100%' }}>
                <View style={styles.subtitleBox}>
                  <Text style={styles.subtitle_page6}>
                    <Text style={{ fontWeight: 600 }}>
                      ¿Qué va pasar{"\n"}
                    </Text>
                    Tu perfil se verá automáticamente en el{"\n"}
                    modo BFF aquí, así como en nuestra{"\n"}
                    nueva app Tyndyn For Friends.
                  </Text>
                </View>
                <View style={styles.subtitleBox}>
                  <Text style={styles.subtitle_page6}>
                    <Text style={{ fontWeight: 600 }}>
                      ¿Por qué hacemos esto?{"\n"}
                    </Text>
                    Mostramos los perfiles de BFF en{"\n"}
                    ambas apps para que todo el mundo{"\n"}
                    pueda conecer a más posibles{"\n"}
                    amistades. Nuestra base jurídica para{"\n"}
                    ello, según la ley de protección de{"\n"}
                    datos, son nuestros intereses legítimos.
                  </Text>
                </View>
                <View style={styles.subtitleBox}>
                  <Text style={styles.subtitle_page6}>
                    BFF y Tyndyn For Friends son{"\n"}
                    propriedad de Upsen Consulting Group. Para más{"\n"}
                    información sobre perfiles{"\n"}
                    compartidos, <Text style={{ fontWeight: 500, textDecorationLine: 'underline' }}>consulta nuestras Preg...</Text>
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.row}>
              <TouchableOpacity style={styles.Button_page6} onPress={handleNext}>
                <Text style={styles.ButtonText_page4}>
                  Entendido
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View >
      )}
    </View >
  );
};
export default Hobbies;