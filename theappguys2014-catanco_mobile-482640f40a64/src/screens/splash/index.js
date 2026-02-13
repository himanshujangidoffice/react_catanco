import React, { useEffect } from 'react';
import { Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { MainBlock } from '../../components/mainBlock';
import { images } from '../../assets/fonts/images/pngs';
import { colors } from '../../shared/theme/Colors';
import styles from './Styles';
import { Routes } from '../../shared/routes';

const Splash = () => {
  const navigation = useNavigation();
  const { walk_through_completed: walkThrough, userToken: token } = useSelector((state) => state.authSlice);

  useEffect(() => {
    const delay = 3000;
    const redirectToAppropriateScreen = () => {
      if (walkThrough) {
        navigation.replace(token!==null ? Routes.Home : Routes.GetStarted);
      } else {
        navigation.navigate(Routes.WalkThrough);
      }
    };

    const timeoutId = setTimeout(redirectToAppropriateScreen, delay);
    return () => clearTimeout(timeoutId);
  }, [walkThrough, token, navigation]);

  return (
    <MainBlock
      statusBarStyle="light-content"
      statusBarColor={colors.black}
      useSafeArea={false}
    >
      <Image source={images.splash} style={styles.image} />
    </MainBlock>
  );
};

export default Splash;
