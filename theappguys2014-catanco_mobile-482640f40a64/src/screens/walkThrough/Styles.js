import {StyleSheet} from 'react-native';
import {HP, WP, scrWidth} from '../../shared/theme/Responsive';
import {colors} from '../../shared/theme/Colors';
import {family} from '../../shared/theme/Family';

export default styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageStyles: {
    flex: 1,
    width: scrWidth,
  },
  textContainer: {
    width: scrWidth,
    position: 'absolute',
    paddingHorizontal: WP('5'),
    bottom: WP('20'),
  },
  titleTextStyle: {
    lineHeight: 40,
    color: colors.black,
    fontSize: 23,
    fontFamily: family.Inter_Bold,
  },
  infoTextStyle: {
    lineHeight: 24,
    marginVertical: WP('3'),
    color: colors.black,
    fontSize: 16,
    fontFamily: family.Inter_medium,
  },
  skipContainer: {
    top: WP('2'),
    marginLeft: WP('1'),
    borderRadius: WP('5'),
    paddingBottom: WP('1.2'),
    paddingTop:WP('1.7'),
    paddingHorizontal: WP('3.5'),
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  skipTextStyle: {
    color: colors.appPink,
    bottom: 1.5,
    fontSize: 16,
    fontFamily: family.Inter_medium,
  },
  activeDotStyle: {
    width: WP('2'),
    height: WP('2'),
    backgroundColor: colors.appPink,
  },
  inActiveDotStyle: {
    width: WP('2'),
    height: WP('2'),
    backgroundColor: colors.white,
  },
  nextContainer: {
    marginRight: WP('1'),
    backgroundColor: colors.appPink,
    height: WP('11'),
    width: WP('11'),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.white,
    borderRadius: 10,
  },
});
