import {View, Text} from 'react-native';
import React, {useEffect, useRef} from 'react';
import styles from './Styles';
import {MainBlock} from '../../../components/mainBlock';
import {AuthHeader} from '../../../components/authHeader';
import {svgIcon} from '../../../assets/fonts/images/svgs';
import KeyboardResponsiveContainer from '../../../components/keyboardResponsiveCont';
import {Formik} from 'formik';
import {Input} from '../../../components/Input';
import {
  ForgotPasswordVS,
  forgotPassword,
} from '../../../shared/utilities/Validations';
import {MainButton} from '../../../components/mainButton';
import {useChangePasswordMutation} from '../../../redux/api/auth';
import {Routes} from '../../../shared/routes';
import {useSnackbar} from '../../../components/snackBar/SnackbarProvider';
import AppTopLoader from '../../../components/TopLoader';
import {colors} from '../../../shared/theme/Colors';
import { useDispatch } from 'react-redux';
import { setInitialToken } from '../../../redux/features/authSlice';

const ForgotPassword = ({navigation}) => {
  const formikRef = useRef();
  const dispatch=useDispatch()
  const [changePassword, response] = useChangePasswordMutation();
  const {isSuccess, isError, isLoading} = response;
  const {showSnackbar} = useSnackbar();

  useEffect(() => {
    if (isSuccess) {
      dispatch(setInitialToken(null))
      navigation.replace(Routes.SignIn);
      showSnackbar('Password has been changed', 'success');
    }
    isError && showSnackbar(response?.error?.data?.message??"Something went wrong!", 'error');
  }, [isSuccess, isError]);

  const submit = val => {
    const {newPassword, confirmNewPassword} = val;
    const formData = new FormData();
    formData.append('new_password', newPassword);
    formData.append('confirm_password', confirmNewPassword);
    changePassword(formData);
  };

  return (
    <MainBlock>
      <AppTopLoader
        color={colors.appPink}
        isLoading={isLoading}
        size={'large'}
      />
      <AuthHeader title={'Set New Password'} backBtn={svgIcon.backBlack} />
      <KeyboardResponsiveContainer style={styles.main}>
        <Formik
          innerRef={formikRef}
          initialValues={forgotPassword}
          onSubmit={(values, {resetForm}) => {
            submit(values);
          }}
          validationSchema={ForgotPasswordVS}>
          {({
            values,
            errors,
            touched,
            handleSubmit,
            handleChange,
            handleBlur,
            isValid,
          }) => {
            const allFieldsFilled =
              values.newPassword && values.confirmNewPassword;
            return (
              <>
                <View style={styles.formContainer}>
                  <Input
                    placeholder="Enter Password"
                    value={values.newPassword}
                    onChangeText={handleChange('newPassword')}
                    autoCapitalize={'none'}
                    touched={touched.newPassword}
                    errorMessage={errors.newPassword}
                    label={'Password '}
                    inputContainerStyle={{marginTop: 45}}
                    secureTextEntry={true}
                    rightIcon={svgIcon.eye}
                  />
                  <Input
                    placeholder="Re-Enter Password"
                    value={values.confirmNewPassword}
                    onChangeText={handleChange('confirmNewPassword')}
                    autoCapitalize={'none'}
                    touched={touched.confirmNewPassword}
                    errorMessage={errors.confirmNewPassword}
                    label={'Re-Enter Password '}
                    inputContainerStyle={{marginTop: 45}}
                    secureTextEntry={true}
                    rightIcon={svgIcon.eye}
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

export default ForgotPassword;
