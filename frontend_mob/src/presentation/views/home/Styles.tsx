import { StyleSheet } from "react-native";
import { MyColors } from
"../../theme/AppTheme";
const HomeStyles =
StyleSheet.create({
container: {
flex: 1,
backgroundColor:
MyColors.primary, 
},
imageBackground: {
width: '100%',
height: '100%',
opacity: 0.7,
bottom: '30%',
position: 'absolute',
},
logoContainer: {
alignSelf: 'center',
marginTop: '25%',
marginBottom: 40,
},
logoImage: {
width: 120,
height: 120,
},
logoText: {
color: 'white',
textAlign: 'center',
fontSize: 24,
marginTop: 15,
fontWeight: 'bold',
},
form: {
width: '100%',
flex: 1,
backgroundColor: 'white',
borderTopLeftRadius: 40,
borderTopRightRadius: 40,
padding: 30,
paddingTop: 40,
},
formText: {
fontWeight: 'bold',
fontSize: 18,
color: MyColors.primary,
marginBottom: 20,
},
formIcon: {
width: 25,
height: 25,
marginTop: 5,

},
formInput: {
flexDirection: 'row',
marginTop: 25, 
},
formTextInput: {
flex: 1,
borderBottomWidth: 1,
borderBottomColor: '#CCCCCC',
marginLeft: 15,
fontSize: 16,
color: MyColors.text,
},
formRegister: {
flexDirection: 'row',
justifyContent: 'center',
marginTop: 30,
},
formRegisterText: {
fontStyle: 'italic',
color: MyColors.secondary,
borderBottomWidth: 1,
borderBottomColor:
MyColors.secondary,
fontWeight: 'bold',
marginLeft: 10,
},
});
export default HomeStyles;
