import {View} from 'react-native';
import React, {useEffect, useRef} from 'react';
import styles from './Styles';
import {MainBlock} from '../../../components/mainBlock';
import {AuthHeader} from '../../../components/authHeader';
import {svgIcon} from '../../../assets/fonts/images/svgs';
import KeyboardResponsiveContainer from '../../../components/keyboardResponsiveCont';
import {Formik} from 'formik';
import {Input} from '../../../components/Input';
import {SendEmailVs, sendEmail} from '../../../shared/utilities/Validations';
import {MainButton} from '../../../components/mainButton';
import {Routes} from '../../../shared/routes';
import {Text} from '../../../components/customText';
import {useSendOtpMutation} from '../../../redux/api/auth';
import {useSnackbar} from '../../../components/snackBar/SnackbarProvider';
import AppTopLoader from '../../../components/TopLoader';
import {colors} from '../../../shared/theme/Colors';

const ForgotPasswordEmail = ({navigation}) => {
  const formikRef = useRef();
  const [sendOtp, response] = useSendOtpMutation();
  const {isError, isSuccess, isLoading} = response;
  const {showSnackbar} = useSnackbar();
  const email = formikRef?.current?.values?.email;

  useEffect(() => {
    if (isSuccess) {
      navigation.navigate(Routes.VerifyEmailOtp, {email});
    }
    isError && showSnackbar(response?.error?.data?.message ?? 'Something went wrong', 'error');
  }, [isSuccess, isError]);

  const submit = val => {
    const formData = new FormData();
    formData.append('email', val?.email);
    sendOtp(formData);
  };

  return (
    <MainBlock>
      <AppTopLoader
        color={colors.appPink}
        isLoading={isLoading}
        size={'large'}
      />
      <AuthHeader title={'Forgot Password'} backBtn={svgIcon.backBlack} />
      <KeyboardResponsiveContainer style={styles.main}>
        <Formik
          innerRef={formikRef}
          initialValues={sendEmail}
          onSubmit={(values, {resetForm}) => {
            submit(values);
          }}
          validationSchema={SendEmailVs}>
          {({
            values,
            errors,
            touched,
            handleSubmit,
            handleChange,
            handleBlur,
            isValid,
          }) => {
            const allFieldsFilled = values.email;
            return (
              <>
                <View style={styles.formContainer}>
                  <Text style={styles.desc}>
                    Please enter your email address we will send you
                    verification code.
                  </Text>
                  <Input
                    placeholder="Enter Email"
                    value={values.email}
                    onChangeText={handleChange('email')}
                    autoCapitalize={'none'}
                    touched={touched.email}
                    errorMessage={errors.email}
                    label={'Email '}
                    inputContainerStyle={{marginTop: 45}}
                  />
                </View>
                <MainButton
                  disable={!isValid || !allFieldsFilled}
                  title={'Continue'}
                  style={styles.mainBtn}
                  onPress={() => {
                    handleSubmit();
                  }}
                />
              </>
            );
          }}
        </Formik>
      </KeyboardResponsiveContainer>
    </MainBlock>
  );
};

export default ForgotPasswordEmail;
