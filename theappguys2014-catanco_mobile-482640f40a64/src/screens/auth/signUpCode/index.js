import {View} from 'react-native';
import React, {useEffect, useRef} from 'react';
import {MainBlock} from '../../../components/mainBlock';
import {AuthHeader} from '../../../components/authHeader';
import {Input} from '../../../components/Input';
import {
  SignUpCodeVS,
  signUpCodeFields,
} from '../../../shared/utilities/Validations';
import {MainButton} from '../../../components/mainButton';
import {Text} from '../../../components/customText';
import {Formik} from 'formik';
import KeyboardResponsiveContainer from '../../../components/keyboardResponsiveCont';
import styles from './Styles';
import {Routes} from '../../../shared/routes';
import {usePreCreationMutation} from '../../../redux/api/auth';
import AppTopLoader from '../../../components/TopLoader';
import {colors} from '../../../shared/theme/Colors';
import {useSnackbar} from '../../../components/snackBar/SnackbarProvider';

const SignUpCode = ({navigation}) => {
  const formikRef = useRef();
  const [preCreation, response] = usePreCreationMutation();
  const {isError, isSuccess, isLoading} = response;
  const {showSnackbar} = useSnackbar();

  useEffect(() => {
    if (isSuccess) {
      navigation.navigate(Routes.SignUp);
    }
    isError &&
      showSnackbar(
        response?.error?.data?.message ?? 'Something went wrong!',
        'error',
      );
  }, [isError, isSuccess]);

  const submit = emailStuff => {
    const {email, code} = emailStuff;
    const formdata = new FormData();
    formdata.append('email', email);
    formdata.append('code', code);
    preCreation(formdata);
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
          initialValues={signUpCodeFields}
          onSubmit={(values, {resetForm}) => {
            submit(values);
          }}
          validationSchema={SignUpCodeVS}>
          {({
            values,
            errors,
            touched,
            handleSubmit,
            handleChange,
            handleBlur,
            isValid,
          }) => {
            const allFieldsFilled = values.email && values.code;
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
                    placeholder="Enter Code"
                    value={values.code}
                    onChangeText={handleChange('code')}
                    touched={touched.code}
                    errorMessage={errors.code}
                    label={'Enter Code '}
                    inputContainerStyle={{marginTop: 50}}
                    keyboardType={'numeric'}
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

export default SignUpCode;
