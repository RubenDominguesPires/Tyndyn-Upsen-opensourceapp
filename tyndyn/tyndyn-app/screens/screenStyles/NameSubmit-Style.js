import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 40,
    backgroundColor: '#809BBF',
    flex: 1,
    flexDirection: 'column',
    position: "relative",
  },
  title: {
    marginTop: 40,
    fontSize: 39,
  },
  text: {
    color: 'black',
    marginTop: 15,
    marginBottom: 60,
    fontSize: 16,
    marginRight: 70,
  },

  label: {
    position: 'absolute',
    left: 10,
    top: 18,
    fontSize: 16,
    transition: '0.2s',
  },

  input: {
    backgroundColor: 'white',
    borderRadius: 10,
    height: 50,
    borderColor: 'black',
    borderWidth: 1,
    marginTop: 10,
    paddingLeft: 10,
    fontSize: 18,
  },

  labelFocused: {
    top: -10,
    fontSize: 12,
  },
});

export default styles;
