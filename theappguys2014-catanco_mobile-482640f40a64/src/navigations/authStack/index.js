import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Routes} from '../../shared/routes';
import SignIn from '../../screens/auth/signIn';
import SignUpCode from '../../screens/auth/signUpCode';
import ForgotPassword from '../../screens/auth/forgotPassword';
import ForgotPasswordEmail from '../../screens/auth/forgotPasswordEmail';
import VerifyEmailOtp from '../../screens/auth/verifyEmailOtp';
import SignUp from '../../screens/auth/signUp';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name={Routes.SignIn} component={SignIn} />
      <Stack.Screen name={Routes.SignUpCode} component={SignUpCode} />
      <Stack.Screen name={Routes.SignUp} component={SignUp} />
      <Stack.Screen
        name={Routes.ForgotPasswordEmail}
        component={ForgotPasswordEmail}
      />
      <Stack.Screen name={Routes.VerifyEmailOtp} component={VerifyEmailOtp} />
      <Stack.Screen name={Routes.ForgotPassword} component={ForgotPassword} />
    </Stack.Navigator>
  );
};
export default AuthStack;
