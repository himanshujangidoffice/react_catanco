import {StyleSheet} from 'react-native';
import {WP} from '../../shared/theme/Responsive';
import {family} from '../../shared/theme/Family';
import {size} from '../../shared/theme/Sizes';
import {colors} from '../../shared/theme/Colors';

export default Styles = StyleSheet.create({
  container: {
    height: 50,
    width: WP(100),
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomWidth: 2,
    borderColor: colors.darkGray,
  },
  title: {
    position: 'absolute',
    left: 60,
    fontFamily: family.Roboto_Bold,
    fontSize: size.medium,
    color: colors.black,
  },
});
