import {StyleSheet} from 'react-native';
import {HP, WP} from '../../shared/theme/Responsive';
import { colors } from '../../shared/theme/Colors';

export default styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.appOlive,
  },
  image: {
    height: HP(100),
    width: WP(100),
  },
});
