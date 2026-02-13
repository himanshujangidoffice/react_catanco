import {StyleSheet} from 'react-native';
import {HP, WP, scrWidth} from '../../shared/theme/Responsive';
import {colors} from '../../shared/theme/Colors';
import {family} from '../../shared/theme/Family';
import {size} from '../../shared/theme/Sizes';

export default styles = StyleSheet.create({
  image: {
    height: HP(100),
    width: WP(100),
  },
  btnContainer: {
    paddingHorizontal: 12,
    flex: 1,
    width: WP(100),
    flexDirection: 'row',
    position: 'absolute',
    justifyContent: 'space-between',
    bottom: 30,
  },
  loginBtnCont: {
    borderRadius: 30,
    backgroundColor: 'transparent',
    width: WP(45),
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.white,
  },
  btnText: {
    color: colors.white,
    fontFamily: family.Inter_Bold,
    fontSize: size.small,
  },
  signUpBtnCont: {
    borderRadius: 30,
    backgroundColor: colors.appPink,
    width: WP(45),
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    width: scrWidth,
    position: 'absolute',
    paddingHorizontal: WP('5'),
    bottom: WP('40'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleTextStyle: {
    lineHeight: 40,
    color: colors.white,
    fontSize: size.title,
    fontFamily: family.Inter_Bold,
  },
  infoTextStyle: {
    lineHeight: 24,
    marginVertical: WP('3'),
    color: colors.white,
    fontSize: 16,
    fontFamily: family.Inter_medium,
  },
});
