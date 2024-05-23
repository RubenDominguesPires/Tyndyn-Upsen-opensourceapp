import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  container: {
    paddingHorizontal: 40,
    backgroundColor: '#809BBF', // Cor de fundo cinzento
    flex: 1,
    flexDirection: 'column',
  },

  title: {
    marginTop: 40,
    fontSize: 40,
  },

  text: {
    marginTop: 15,
    marginBottom: 60,
    fontSize: 15,
    marginRight: 70,
    textAlign: "justify",
  },

  phoneInputContainer: {
    borderRadius: 10, // Bordas redondas
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "black",
  },

  check: {
    marginTop: 15,
  },

  Validation_message: {
    marginTop: 15,
  },

  // --------------------------- PART 2 -----------------------------------

  subtitle_container: {
    marginTop: 15,
    flex: 1,
    flexDirection: 'row',
  },

});

export default styles;
