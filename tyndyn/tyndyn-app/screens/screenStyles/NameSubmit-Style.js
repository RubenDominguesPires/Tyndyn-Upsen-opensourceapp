import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  // NAME SUBMIT CSS----------------------------------------------------------------

  container: {
    paddingHorizontal: 40,
    backgroundColor: '#809BBF',
    flex: 1,
    flexDirection: 'column',
    position: "relative",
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

  // NAME SUBMIT CSS ONEPAGE1----------------------------------------------------------------
  // PHOTO UPLOAD CSS ONEPAGE2----------------------------------------------------------------

  container_page2: {
    paddingHorizontal: 40,
    backgroundColor: '#809BBF',
    flex: 1,
    flexDirection: 'column',
    position: "relative",
  },

  title_page2: {
    marginTop: 25,
    fontSize: 39,
  },

  text_page2: {
    color: 'black',
    marginTop: 15,
    marginBottom: 40,
    fontSize: 16,
    marginRight: 70,
  },

  subtitle_container_page2: {
    marginTop: 15,
    marginBottom: 268,
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  subtitle_page2: {
    fontSize: 15,
  },

});

export default styles;
