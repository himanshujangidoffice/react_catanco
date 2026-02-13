import {StyleSheet} from 'react-native';
import {colors} from '../../shared/theme/Colors';
import {size} from '../../shared/theme/Sizes';
import { family } from '../../shared/theme/Family';

export default styles = StyleSheet.create({
  mainContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    height: 50,
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomColor: colors.darkGray,
    borderBottomWidth: 2,
  },
  title: {
    position: 'absolute',
    alignSelf: 'center',
    right: 0,
    left: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: -1,
  },
  titleText: {
    fontSize: size.large,
    color: colors.black,
    fontFamily:family.Inter_medium
  },
  back: {
    height: 40,
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
