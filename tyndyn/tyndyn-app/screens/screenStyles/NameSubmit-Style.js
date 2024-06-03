import { StyleSheet } from "react-native";
import { Checkbox } from "react-native-paper";

const styles = StyleSheet.create({
  // Common styles
  container: {
    flex: 1,
    paddingHorizontal: 40,
    backgroundColor: '#809BBF',
    flexDirection: 'row',
  },
  column: {
    flex: 1,
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  row_child1: {
    marginBottom: 20,
    flexDirection: 'row',
  },
  title: {
    marginTop: 25,
    fontSize: 39,
  },
  text: {
    color: 'black',
    marginTop: 15,
    marginBottom: 40,
    fontSize: 16,
    marginRight: 70,
  },
  submission_container: {
    marginTop: 15,
    marginBottom: 260,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 15,
  },
  // Name submit page styles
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
  EyeIcon: {
    fontSize: 15,
    marginRight: 10,
    marginLeft: -25,
  },
  circle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginLeft: 80,
    backgroundColor: '#98B1D4',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'white',
  },
  // Page 2 styles
  dateContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  title_page2: {
    marginTop: 25,
    marginBottom: 40,
    fontSize: 39,
  },
  submission_container2: {
    marginTop: 70,
    marginBottom: 10,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  EyeIcon2: {
    fontSize: 15,
    marginRight: 10,
    marginLeft: -25,
  },
  circle2: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginLeft: 20,
    backgroundColor: '#98B1D4',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'white',
  },

  date_page2: {
    backgroundColor: 'white',
    borderRadius: 10,
    height: 50,
    borderColor: 'black',
    borderWidth: 1,
    padding: 15,
    marginTop: 3,
  },
  date1_page2: {
    fontSize: 18,
    width: 58,
  },
  date2_page2: {
    fontSize: 18,
    width: 63,
  },
  date3_page2: {
    fontSize: 18,
    width: 79,
  },

  // PAGE 3
  GenderContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  title_page3: {
    marginTop: 25,
    marginBottom: 15,
    fontSize: 39,
  },

  subtitle_page3: {
    fontSize: 16,
    marginBottom: 30,
  },
  text3: {
    fontSize: 15,
  },
  CheckBox: {
    marginLeft: 0,
    height: 55,
    justifyContent: 'center',
    borderRadius: 20,
  },
  Box: {
    width: "100%",
  },
  CheckBoxText: {
    fontSize: 16,
    flex: 1,
    marginLeft: 10, // Ajuste conforme necessário
  },

  submission_container3: {
    flexDirection: 'row',
    marginTop: 20,
    marginBottom: 10,
    marginRight: 100,
  },

  EyeIcon3: {
    fontSize: 15,
    marginRight: 10,
    marginLeft: -25,
  },
  circle3: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginLeft: 20,
    backgroundColor: '#98B1D4',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'white',
  },
});

export default styles;
