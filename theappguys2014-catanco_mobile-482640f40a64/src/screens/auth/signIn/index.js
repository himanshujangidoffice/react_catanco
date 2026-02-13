import {View} from 'react-native';
import React, {useEffect, useRef} from 'react';
import {MainBlock} from '../../../components/mainBlock';
import {AuthHeader} from '../../../components/authHeader';
import {Input} from '../../../components/Input';
import {
  SigninVS,
  signinFormFields,
} from '../../../shared/utilities/Validations';
import {MainButton} from '../../../components/mainButton';
import {Text} from '../../../components/customText';
import {Formik} from 'formik';
import KeyboardResponsiveContainer from '../../../components/keyboardResponsiveCont';
import styles from './Styles';
import {svgIcon} from '../../../assets/fonts/images/svgs';
import {Routes} from '../../../shared/routes';
import {useLoginUserMutation} from '../../../redux/api/auth';
import {useSnackbar} from '../../../components/snackBar/SnackbarProvider';
import AppTopLoader from '../../../components/TopLoader';
import {colors} from '../../../shared/theme/Colors';
import {useDispatch} from 'react-redux';
import {setInitialToken, setUserToken} from '../../../redux/features/authSlice';

const SignIn = ({navigation}) => {
  const formikRef = useRef();
  const dispatch = useDispatch();
  const [loginUser, responseLogin] = useLoginUserMutation();
  const {isError, isSuccess, isLoading} = responseLogin;
  const {showSnackbar} = useSnackbar();
  const clickForgotPassword = () => {
    navigation.navigate(Routes.ForgotPasswordEmail);
  };

  useEffect(() => {
    if (isSuccess) {
      showSnackbar('SuccessFully Logged in', 'success');
      const bearer_token = responseLogin?.data?.bearer_token;
      dispatch(setInitialToken(bearer_token));
      dispatch(setUserToken(bearer_token));
      navigation.replace(Routes.Home);
    }
    isError &&
      showSnackbar(
        responseLogin?.error?.data?.message ?? 'Something went wrong',
        'error',
      );
  }, [isError, isSuccess]);

  const submit = val => {
    const {email, password} = val;
    const formdata = new FormData();
    formdata.append('email', email);
    formdata.append('password', password);
    loginUser(formdata);
  };

  return (
    <MainBlock>
      <AppTopLoader
        isLoading={isLoading}
        color={colors.appPink}
        size={'large'}
      />
      <AuthHeader title={'Login'} backBtn={true} />
      <KeyboardResponsiveContainer style={styles.main}>
        <Formik
          innerRef={formikRef}
          initialValues={signinFormFields}
          onSubmit={(values, {resetForm}) => {
            submit(values);
          }}
          validationSchema={SigninVS}>
          {({
            values,
            errors,
            touched,
            handleSubmit,
            handleChange,
            handleBlur,
            isValid,
          }) => {
            const allFieldsFilled = values.email && values.password;
            return (
              <>
                <View style={styles.formContainer}>
                  <Input
                    placeholder="Email"
                    value={values.email}
                    onChangeText={handleChange('email')}
                    autoCapitalize={'none'}
                    touched={touched.email}
                    errorMessage={errors.email}
                    label={'Email '}
                    inputContainerStyle={{marginTop: 50}}
                  />

                  <Input
                    placeholder="Password"
                    value={values.password}
                    onChangeText={handleChange('password')}
                    touched={touched.password}
                    errorMessage={errors.password}
                    secureTextEntry={true}
                    label={'Password '}
                    inputContainerStyle={{marginTop: 50}}
                    rightIcon={svgIcon.eye}
                  />

                  <Text onPress={clickForgotPassword} style={styles.forgot}>
                    Forgot Password?
                  </Text>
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

export default SignIn;
