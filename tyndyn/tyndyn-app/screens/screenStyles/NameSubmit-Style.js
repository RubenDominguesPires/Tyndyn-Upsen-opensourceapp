import { StyleSheet } from "react-native";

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
  subtitle_container: {
    marginTop: 15,
    marginBottom: 268,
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
    alignContent: 'flex-start',
  },
  date_page2: {
    backgroundColor: 'white',
    borderRadius: 10,
    height: 50,
    borderColor: 'black',
    borderWidth: 1,
    padding: 15,
    marginHorizontal: 10,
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
});

export default styles;
