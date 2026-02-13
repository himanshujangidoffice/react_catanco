import React, {useEffect} from 'react';
import {View, TouchableOpacity, StyleSheet} from 'react-native';
import {MainBlock} from '../../components/mainBlock';
import {Text} from '../../components/customText';
import {useDispatch, useSelector} from 'react-redux';
import {
  setInitialToken,
  setUser,
  setUserToken,
} from '../../redux/features/authSlice';
import {Routes} from '../../shared/routes';
import {size} from '../../shared/theme/Sizes';
import {family} from '../../shared/theme/Family';
import {colors} from '../../shared/theme/Colors';
import {useLogOutMutation} from '../../redux/api/auth';
import {useSnackbar} from '../../components/snackBar/SnackbarProvider';

const Home = ({navigation}) => {
  const dispatch = useDispatch();
  const {showSnackbar} = useSnackbar();
  const auth = useSelector(state => state.authSlice);
console.log("auth>>>",auth);
  //nothing happening in backend for logout so just need to remove bearer token from local memory
  //   const [logOut, response] = useLogOutMutation();
  //   const {isError, isSuccess, isLoading} = response;

  //   useEffect(() => {
  //     if (isSuccess) {
  //       dispatch(setUserToken(null));
  //       navigation.replace(Routes.GetStarted);
  //     }
  //     isError &&
  //       showSnackbar(
  //         response?.error?.data?.message ?? 'Something went wrong',
  //         'error',
  //       );
  //   }, [isSuccess, isError]);

  const handleLogout = () => {
    dispatch(setUserToken(null));
    dispatch(setInitialToken(null));
    dispatch(setUser(null));
    navigation.replace(Routes.GetStarted);
    // logOut();
  };

  return (
    <MainBlock style={styles.container}>
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
      <View style={styles.homeScreenWrapper}>
        <Text style={styles.homeScreenText}>Home Screen</Text>
      </View>
    </MainBlock>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.disablePink,
  },
  logoutButton: {
    padding: 20,
  },
  logoutText: {
    fontSize: size.large,
    fontFamily: family.Inter_Bold,
    color: colors.appPink,
  },
  homeScreenWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeScreenText: {
    fontSize: size.large,
    fontFamily: family.Inter_Bold,
    color: colors.darkGreen,
  },
});

export default Home;
