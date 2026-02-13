import {StyleSheet} from 'react-native';
import {colors} from '../../../shared/theme/Colors';
import {family} from '../../../shared/theme/Family';
import {size} from '../../../shared/theme/Sizes';
import { HP, WP } from '../../../shared/theme/Responsive';

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.appOlive,
  },
  main: {
    flex: 1,
  },
  formContainer: {
    width: WP(92),
    alignSelf: 'center',
  },
  mainBtn: {
    alignSelf: 'center',
    position: 'absolute',
    bottom: 30,
  },
  forgot: {
    fontSize: size.xxsmall,
    fontFamily: family.Inter_medium,
    color: colors.black,
    alignSelf: 'flex-end',
    marginVertical: 10,
  },
  textForSignup: {
    alignSelf: 'center',
    color: colors.appPink,
    fontFamily: family.Inter_medium,
    marginVertical: 50,
  },
});
