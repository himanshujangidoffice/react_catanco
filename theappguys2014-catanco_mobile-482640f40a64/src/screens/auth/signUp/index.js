import {View} from 'react-native';
import React, {useEffect, useRef} from 'react';
import {MainBlock} from '../../../components/mainBlock';
import {AuthHeader} from '../../../components/authHeader';
import {Input} from '../../../components/Input';
import {
  SignupVS,
  signupFormFields,
} from '../../../shared/utilities/Validations';
import {MainButton} from '../../../components/mainButton';
import {Text} from '../../../components/customText';
import {Formik} from 'formik';
import KeyboardResponsiveContainer from '../../../components/keyboardResponsiveCont';
import styles from './Styles';
import {svgIcon} from '../../../assets/fonts/images/svgs';
import {useCreateUserMutation} from '../../../redux/api/auth';
import AppTopLoader from '../../../components/TopLoader';
import {colors} from '../../../shared/theme/Colors';
import {Routes} from '../../../shared/routes';
import {useSnackbar} from '../../../components/snackBar/SnackbarProvider';

const SignUp = ({navigation, route}) => {
  const formikRef = useRef();
  const [createUser, createResponse] = useCreateUserMutation();
  const {isError, isSuccess, isLoading} = createResponse;
  const {showSnackbar} = useSnackbar();

  useEffect(() => {
    if (isSuccess) {
      showSnackbar('Successfully created account', 'success');
      navigation.replace(Routes.SignIn);
    }
    isError &&
      showSnackbar(
        createResponse?.error?.data?.message ?? 'Something went wrong!',
        'error',
      );
  }, [isSuccess, isError]);

  const submit = val => {
    const {firstName, lastName, newPassword} = val;
    const formData = new FormData();

    formData.append('registration[first_name]', firstName);
    formData.append('registration[last_name]', lastName);
    formData.append('registration[password]', newPassword);
    createUser(formData);
  };

  return (
    <MainBlock>
      <AppTopLoader
        isLoading={isLoading}
        color={colors.appPink}
        size={'large'}
      />
      <AuthHeader title={'Signup'} backBtn={true} />
      <KeyboardResponsiveContainer style={styles.main}>
        <Formik
          innerRef={formikRef}
          initialValues={signupFormFields}
          onSubmit={(values, {resetForm}) => {
            submit(values);
          }}
          validationSchema={SignupVS}>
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
              values.firstName &&
              values.lastName &&
              values.newPassword &&
              values.confirmNewPassword;
            return (
              <>
                <View style={styles.formContainer}>
                  <Input
                    placeholder="Enter First Name"
                    value={values.firstName}
                    onChangeText={handleChange('firstName')}
                    autoCapitalize={'none'}
                    touched={touched.firstName}
                    errorMessage={errors.firstName}
                    label={'First Name '}
                    inputContainerStyle={{marginTop: 45}}
                  />
                  <Input
                    placeholder="Enter Last Name"
                    value={values.lastName}
                    onChangeText={handleChange('lastName')}
                    autoCapitalize={'none'}
                    touched={touched.lastName}
                    errorMessage={errors.lastName}
                    label={'Last Name '}
                    inputContainerStyle={{marginTop: 45}}
                  />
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

export default SignUp;
