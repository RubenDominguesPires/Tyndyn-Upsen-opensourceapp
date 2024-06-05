import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 18,
    width: '100%',
    backgroundColor: '#809BBF',
  },
  container2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    marginBottom: 30,
    paddingHorizontal: 30,
  },
  column: {
    flex: 1,
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
  },
  title: {
    marginTop: 25,
    marginBottom: 20,
    fontSize: 35,
    fontWeight: '500',
  },
  title2: {
    fontSize: 20,
    fontWeight: '500',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  switch: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subtitle2: {
    fontSize: 16,
    marginBottom: 20,
  },
  HobbieContainer: {
    width: '100%',
  },
  row_Hobbies_Box: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    marginBottom: 40,

  },
  row_Hobbie_title: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 15,
  },
  row_Hobbie_content: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '93%',
  },

  HobbieSelect: {
    padding: 10,
    borderRadius: 20,
    marginBottom: 5,
    marginRight: 5,
    backgroundColor: 'white',
  },
  submit: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  circle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#98B1D4',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: 'white',
  },

  column_submit: {
    justifyContent: 'center',
    paddingVertical: 20,
    height: 70,
  },

  column_submit1: {
    flexDirection: 'column',
    width: '20%'
  },
  column_submit2: {
    flexDirection: 'colum',
    alignItems: 'flex-end',
    width: '60%',
  },
  column_submit3: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    width: '20%',
  },

  //PAGE 3 ------------------------------------------------------------------------------------------

  Box: {
    width: "100%",
  },
  row_Box: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    backgroundColor: 'yellow',
  },
  row_submit: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    backgroundColor: 'cyan',
  },
  CheckBox: {
    marginLeft: 0,
    marginRight: 0,
    height: 55,
    justifyContent: 'center',
    borderRadius: 15,
  },
  CheckBoxText: {
    fontSize: 16,
    flex: 1,
    marginLeft: 10, // Ajuste conforme necessário
  },


  column_submit1_page3: {
    flexDirection: 'column',
    width: '50%'
  },
  column_submit3_page3: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    width: '50%',
  },
});

export default styles;