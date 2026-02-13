import {View, ImageBackground} from 'react-native';
import React from 'react';
// import {svgImage} from '../../assets/images/svgs';
import {useNavigation} from '@react-navigation/native';
import {colors} from '../../shared/theme/Colors';
import {Text} from '../../components/customText';
import {WALKTHROUGH_SLIDES} from '../../shared/constant';
import AppIntroSlider from 'react-native-app-intro-slider';
import styles from './Styles';
import {MainBlock} from '../../components/mainBlock';
import {svgIcon} from '../../assets/fonts/images/svgs';
import {Routes} from '../../shared/routes';
import {useDispatch} from 'react-redux';
import { setWalkThrough } from '../../redux/features/authSlice';

const WalkThrough = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const renderItem = ({item}) => (
    <ImageBackground style={styles.imageStyles} source={item.image}>
      <View style={styles.textContainer}>
        <Text style={styles.titleTextStyle}>{item?.title}</Text>
        <Text style={styles.infoTextStyle}>{item?.text}</Text>
      </View>
    </ImageBackground>
  );

  const onDone = () => {
    navigation.replace(Routes.GetStarted);
    dispatch(setWalkThrough(true))
  };

  const renderNextButton = () => (
    <View style={styles.nextContainer}>{svgIcon.arrowFwd}</View>
  );

  const renderSkipButton = () => (
    <View style={styles.skipContainer}>
      <Text style={styles.skipTextStyle}>Skip</Text>
    </View>
  );

  const keyExtractor = item => item?.key;

  return (
    <MainBlock
      useSafeArea={false}
      statusBarStyle="light-content"
      statusBarColor={colors.white}>
      <AppIntroSlider
        data={WALKTHROUGH_SLIDES}
        showSkipButton={true}
        onSkip={onDone}
        onDone={onDone}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        renderDoneButton={renderNextButton}
        renderSkipButton={renderSkipButton}
        renderNextButton={renderNextButton}
        dotStyle={styles.inActiveDotStyle}
        activeDotStyle={styles.activeDotStyle}
      />
    </MainBlock>
  );
};

export default WalkThrough;
