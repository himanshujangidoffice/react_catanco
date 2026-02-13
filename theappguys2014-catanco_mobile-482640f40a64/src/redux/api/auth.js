import { BASE_URL, PREFIX } from '@env';
import { setInitialToken, setUser, setUserToken } from '../features/authSlice';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { endpoints } from '../../shared/endpoints';

console.log('BASE_URL--', `${BASE_URL}${PREFIX}`);

const customHeaders = {
  Accept: 'application/json',
  'content-type': 'application/json',
};

// Base Query with Error Logging
const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const { authSlice } = getState();
    headers.set('Authorization', `Token ${authSlice?.initialToken}`);
  },
});

// Helper function for consistent logging
const logApi = (url, params, response, error = null) => {
  console.log('------------------------------------');
  console.log('📤 API Request:', url);
  if (params) {
    console.log('🧾 Request Body:', JSON.stringify(params, null, 2));
  }

  if (response) {
    console.log('✅ API Response:', JSON.stringify(response, null, 2));
  }

  if (error) {
    console.error('❌ API Error:', JSON.stringify(error, null, 2));
  }
  console.log('------------------------------------');
};

// Wrapper to handle errors in transformResponse
const handleResponse = (url, response) => {
  if (!response) {
    console.error(`❌ [${url}] → Empty or undefined response`);
    return response;
  }

  if (response?.status && response?.status !== 200 && response?.status !== 'success') {
    console.error(`⚠️ [${url}] → API returned non-success status:`, response.status);
    console.error('🔍 Response:', JSON.stringify(response, null, 2));
  }

  logApi(url, null, response);
  return response;
};

export const AuthApis = createApi({
  reducerPath: 'authApis',
  baseQuery,
  endpoints: builder => ({
    // PreCreation
    preCreation: builder.mutation({
      query: formdata => {
        const url = `${PREFIX}${endpoints.PreSignUp}`;
        logApi(url, formdata);
        return {
          url,
          method: 'post',
          headers: customHeaders,
          body: formdata,
        };
      },
      transformResponse: result => handleResponse(`${PREFIX}${endpoints.PreSignUp}`, result),
      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setInitialToken(data?.bearer_token));
        } catch (error) {
          logApi(`${PREFIX}${endpoints.PreSignUp}`, args, null, error);
        }
      },
    }),

    // Create User
    createUser: builder.mutation({
      query: formdata => {
        const url = `${PREFIX}${endpoints.SignUp}`;
        logApi(url, formdata);
        return {
          url,
          method: 'post',
          headers: customHeaders,
          body: formdata,
        };
      },
      transformResponse: result => handleResponse(`${PREFIX}${endpoints.SignUp}`, result),
      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setUser(data?.data));
        } catch (error) {
          logApi(`${PREFIX}${endpoints.SignUp}`, args, null, error);
        }
      },
    }),

    // Login User
    loginUser: builder.mutation({
      query: formData => {
        const url = `${PREFIX}${endpoints.SignIn}`;
        logApi(url, formData);
        return {
          url,
          method: 'post',
          headers: customHeaders,
          body: formData,
        };
      },
      transformResponse: result => handleResponse(`${PREFIX}${endpoints.SignIn}`, result),
      async onQueryStarted(args, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(setUserToken(data?.bearer_token));
          dispatch(setInitialToken(data?.bearer_token));
          dispatch(setUser(data));
        } catch (error) {
          logApi(`${PREFIX}${endpoints.SignIn}`, args, null, error);
        }
      },
    }),

    // Send OTP
    sendOtp: builder.mutation({
      query: formData => {
        const url = `${PREFIX}${endpoints.sendOtp}`;
        logApi(url, formData);
        return {
          url,
          method: 'post',
          headers: customHeaders,
          body: formData,
        };
      },
      transformResponse: result => handleResponse(`${PREFIX}${endpoints.sendOtp}`, result),
      async onQueryStarted(args, { queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch (error) {
          logApi(`${PREFIX}${endpoints.sendOtp}`, args, null, error);
        }
      },
    }),

    // Verify OTP
    verifyOtp: builder.mutation({
      query: formData => {
        const url = `${PREFIX}${endpoints.verifyOtp}`;
        logApi(url, formData);
        return {
          url,
          method: 'post',
          headers: customHeaders,
          body: formData,
        };
      },
      transformResponse: result => handleResponse(`${PREFIX}${endpoints.verifyOtp}`, result),
      async onQueryStarted(args, { queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch (error) {
          logApi(`${PREFIX}${endpoints.verifyOtp}`, args, null, error);
        }
      },
    }),

    // Change Password
    changePassword: builder.mutation({
      query: formData => {
        const url = `${PREFIX}${endpoints.changePassword}`;
        logApi(url, formData);
        return {
          url,
          method: 'post',
          headers: customHeaders,
          body: formData,
        };
      },
      transformResponse: result => handleResponse(`${PREFIX}${endpoints.changePassword}`, result),
      async onQueryStarted(args, { queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch (error) {
          logApi(`${PREFIX}${endpoints.changePassword}`, args, null, error);
        }
      },
    }),

    // Logout
    logOut: builder.mutation({
      query: formData => {
        const url = `${PREFIX}${endpoints.logout}`;
        logApi(url, formData);
        return {
          url,
          method: 'put',
          headers: customHeaders,
          body: formData,
        };
      },
      transformResponse: result => handleResponse(`${PREFIX}${endpoints.logout}`, result),
      async onQueryStarted(args, { queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch (error) {
          logApi(`${PREFIX}${endpoints.logout}`, args, null, error);
        }
      },
    }),
  }),
});

export const {
  usePreCreationMutation,
  useCreateUserMutation,
  useLoginUserMutation,
  useSendOtpMutation,
  useVerifyOtpMutation,
  useChangePasswordMutation,
  useLogOutMutation,
} = AuthApis;
