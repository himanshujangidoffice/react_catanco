import {StyleSheet} from 'react-native';
import {HP, WP} from '../../../shared/theme/Responsive';
import {colors} from '../../../shared/theme/Colors';
import { size } from '../../../shared/theme/Sizes';
import { family } from '../../../shared/theme/Family';

export default styles = StyleSheet.create({
  textInputContainer: {
    width: '95%',
    marginTop: HP(5),
    alignSelf: 'center',
  },
  roundedTextInput: {
    width: 50,
    height: 60,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: colors.appPink,
    backgroundColor: colors.appPink,
    color: colors.white,
  },
  text:{
    width: WP(90),
    alignSelf: 'center',
    marginTop: 20,
    fontSize: size.small,
    color: colors.textGray,
  },
  receiveCode:{
    color:colors.black,
    fontSize:size.small
  },
  timer:{
    color:colors.darkGreen,
    fontSize:size.medium,
    marginVertical:20,
    fontFamily:family.Roboto_Medium
  },
  resendCont:{
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
