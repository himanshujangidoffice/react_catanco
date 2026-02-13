import {View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import styles from './Styles';
import {useNavigation} from '@react-navigation/native';
import {MainBlock} from '../../components/mainBlock';
import {images} from '../../assets/fonts/images/pngs';
import {Routes} from '../../shared/routes';
import {Text} from '../../components/customText';

const GetStarted = () => {
  const navigation = useNavigation();

  return (
    <MainBlock
      statusBarColor="transparent"
      statusBarStyle="light-content"
      useSafeArea={false}>
      <View>
        <Image source={images.getStarted} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.titleTextStyle}>Catanco</Text>
          <Text style={styles.infoTextStyle}>
            Track everything in one place
          </Text>
        </View>
        <View style={styles.btnContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate(Routes.AuthStack)}
            style={styles.loginBtnCont}>
            <Text style={styles.btnText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate(Routes.AuthStack, {screen: Routes.SignUpCode})
            }
            style={styles.signUpBtnCont}>
            <Text style={styles.btnText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </MainBlock>
  );
};

export default GetStarted;
