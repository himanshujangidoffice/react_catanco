import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import OTPTextView from 'react-native-otp-textinput';
import {colors} from '../../../shared/theme/Colors';
import styles from './Styles';
import {formatTime} from '../../../shared/helper/functions';
import {useSnackbar} from '../../../components/snackBar/SnackbarProvider';
import AppTopLoader from '../../../components/TopLoader';
import {AuthHeader} from '../../../components/authHeader';
import {Text} from '../../../components/customText';
import {MainBlock} from '../../../components/mainBlock';
import {Routes} from '../../../shared/routes';
import {
  useSendOtpMutation,
  useVerifyOtpMutation,
} from '../../../redux/api/auth';
import {useDispatch} from 'react-redux';
import {setInitialToken} from '../../../redux/features/authSlice';

const VerifyEmailOtp = ({navigation, route}) => {
  const dispatch = useDispatch();
  const email = route?.params?.email;
  const otpTextViewRef = useRef(null);
  const {showSnackbar} = useSnackbar();

  const [otp, setOtp] = useState('');
  const [timeLeft, setTimeLeft] = useState(120);
  const [resendVisible, setResendVisible] = useState(false);

  const [sendOtp, response] = useSendOtpMutation();
  const {isSuccess, isError, isLoading} = response;

  const [verifyOtp, verifyResponse] = useVerifyOtpMutation();
  const {
    isSuccess: verifySuccess,
    isError: verifyError,
    isLoading: verifyLoading,
  } = verifyResponse;

  useEffect(() => {
    if (isSuccess) {
      setTimeLeft(120);
      setResendVisible(false);
    }
    isError &&
      showSnackbar(
        response?.error?.data?.message ?? 'Something went wrong!',
        'error',
      );
  }, [isSuccess, isError]);

  useEffect(() => {
    if (timeLeft > 0) {
      const interval = setInterval(() => {
        setTimeLeft(prevTime => prevTime - 1);
      }, 1000);

      return () => clearInterval(interval);
    } else {
      setResendVisible(true);
    }
  }, [timeLeft]);

  const handleResend = () => {
    const formdata = new FormData();
    formdata.append('email', email);
    sendOtp(formdata);
  };

  // verify otp
  useEffect(() => {
    if (otp.length == 6) {
      const formdata = new FormData();
      formdata.append('otp', otp);
      formdata.append('email', email);
      verifyOtp(formdata);
    }
  }, [otp]);

  useEffect(() => {
    if (verifySuccess) {
      otpTextViewRef?.current?.setValue('');
      const bearer_token = verifyResponse?.data?.bearer_token;
      dispatch(setInitialToken(bearer_token));
      navigation.replace(Routes.ForgotPassword);
    }
    if (verifyError) {
      otpTextViewRef?.current?.setValue('');
      showSnackbar(
        verifyResponse?.error?.data?.message ?? 'Something went wrong',
        'error',
      );
    }
  }, [verifyError, verifySuccess]);

  return (
    <MainBlock>
      <AppTopLoader
        size={'large'}
        color={colors.appPink}
        isLoading={verifyLoading || isLoading}
      />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={{flex: 1}}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <ScrollView contentContainerStyle={{flexGrow: 1}} nestedScrollEnabled>
            <AuthHeader title={'Verify Email'} backBtn={true} />

            <Text style={styles.text}>
              Please check your email {email}. We send you the verification
              code.
            </Text>

            <OTPTextView
              ref={otpTextViewRef}
              handleTextChange={text => setOtp(text)}
              containerStyle={styles.textInputContainer}
              textInputStyle={styles.roundedTextInput}
              inputCount={6}
              inputCellLength={1}
              tintColor={colors.appPink}
              offTintColor={colors.darkGray}
            />

            <View style={styles.resendCont}>
              <Text
                onPress={() => navigation.navigate('SetNewPassword')}
                style={styles.receiveCode}>
                Haven’t received code?
              </Text>

              {resendVisible ? (
                // Resend button when the timer finishes
                <Text onPress={handleResend} style={styles.timer}>
                  Resend Code
                </Text>
              ) : (
                // Timer countdown
                <Text style={styles.timer}>
                  Please wait {formatTime(timeLeft)}
                </Text>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </MainBlock>
  );
};

export default VerifyEmailOtp;
