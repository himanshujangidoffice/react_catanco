import {StyleSheet} from 'react-native';
import {colors} from '../../../shared/theme/Colors';
import { WP } from '../../../shared/theme/Responsive';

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
  desc:{
    alignSelf: 'flex-start',
    color: colors.textGray,
    marginVertical: 20,
  }
});
