import * as Yup from 'yup';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const signupFormFields = {
  firstName: '',
  lastName: '',
  email: '',
  newPassword: '',
  confirmNewPassword: '',
};

export const signinFormFields = {
  email: '',
  password: '',
};

export const signUpCodeFields = {
  email: '',
  code: '',
};

export const signupPassword = {
  password: '',
  confirmPassword: '',
};

export const forgotPassword = {
  newPassword: '',
  confirmNewPassword: '',
};

export const changePassword = {
  password: '',
  newPassword: '',
  confirmNewPassword: '',
};

export const contactUs = {
  name: '',
  subject: '',
  email: '',
  message: '',
};

export const sendEmail = {
  email: '',
};

export const addProduct = {
  choosePlatform: '',
  productName: '',
  price: '',
  link: '',
  image: '',
};

export const SignupVS = Yup.object().shape({
  firstName: Yup.string()
    .required('First Name is required')
    .test('not-email', 'First Name cannot be an email address', value => {
      // Check if the first name is not an email address
      return !value.includes('@');
    })
    .matches(
      /^[A-Za-z\s]+$/,
      'First Name cannot contain numbers or special characters',
    ),
  lastName: Yup.string()
    .required('Last Name is required')
    .test('not-email', 'Last Name cannot be an email address', value => {
      // Check if the first name is not an email address
      return !value.includes('@');
    })
    .matches(
      /^[A-Za-z\s]+$/,
      'Last Name cannot contain numbers or special characters',
    ),

  newPassword: Yup.string()
    .min(6, 'New password must be at least 6 characters')
    .notOneOf(
      [Yup.ref('oldPassword')],
      'New password must be different from the old password',
    )
    .required('New password is required'),

  confirmNewPassword: Yup.string()
    .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
    .required('Confirm new password is required'),
});

export const SignupPassword = Yup.object().shape({
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password Required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .min(6, 'Password must be at least 6 characters')
    .required('Password Required'),
});

export const ChangePasswordVS = Yup.object().shape({
  password: Yup.string()
    .min(6, 'Old password must be at least 6 characters')
    .required('Old password is required'),

  newPassword: Yup.string()
    .min(6, 'New password must be at least 6 characters')
    .notOneOf(
      [Yup.ref('oldPassword')],
      'New password must be different from the old password',
    )
    .required('New password is required'),

  confirmNewPassword: Yup.string()
    .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
    .required('Confirm new password is required'),
});

export const ForgotPasswordVS = Yup.object().shape({
  newPassword: Yup.string()
    .min(6, 'New password must be at least 6 characters')
    .required('New password is required'),

  confirmNewPassword: Yup.string()
    .oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
    .required('Confirm new password is required'),
});

export const SigninVS = Yup.object().shape({
  email: Yup.string()
    .matches(emailRegex, 'Please provide a valid email address')
    .required('Email Required')
    .email('Please provide a valid email address'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password Required'),
});

export const SignUpCodeVS = Yup.object().shape({
  email: Yup.string()
    .matches(emailRegex, 'Please provide a valid email address')
    .required('Email Required')
    .email('Please provide a valid email address'),
  code: Yup.string()
    .min(6, 'Code must be at least 6 characters')
    .required('Code Required'),
});

export const SendEmailVs = Yup.object().shape({
  email: Yup.string()
    .matches(emailRegex, 'Please provide a valid email address')
    .required('Email Required')
    .email('Please provide a valid email address'),
});

export const AddProdVs = Yup.object().shape({
  choosePlatform: Yup.string().required('Platform is required'),
  productName: Yup.string().required('Product name is required'),
  price: Yup.number()
    .typeError('Price must be a number')
    .required('Price is required'),
  link: Yup.string().url('Must be a valid URL').required('Link is required'),
  image: Yup.string().required('Product image is required!'),
});

export const ContactUsVs = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  subject: Yup.string().required('Subject is required'),
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  message: Yup.string().required('Message is required'),
});
