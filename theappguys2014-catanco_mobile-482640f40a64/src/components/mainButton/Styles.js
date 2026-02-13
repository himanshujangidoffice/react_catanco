import {StyleSheet} from 'react-native';
import {colors} from '../../shared/theme/Colors';
import {size} from '../../shared/theme/Sizes';
import {family} from '../../shared/theme/Family';
import { WP } from '../../shared/theme/Responsive';

export default styles = StyleSheet.create({
  btnContainer: (disable)=>{return{
    height: 50,
    width: WP(90),
    borderRadius: 30,
    backgroundColor: disable?colors.disablePink:colors.appPink,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  }},
  text: icon => {
    return {
      color: colors.white,
      fontSize: size.small,
      fontFamily: family.Inter_medium,
      marginLeft: icon != null && 10,
    };
  },
});
