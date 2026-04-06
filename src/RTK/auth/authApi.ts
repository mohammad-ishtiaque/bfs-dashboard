import { baseApi } from "../api";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
    }),
    forgotPassword: builder.mutation({
      query: (email) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: email,
      }),
    }),
    verifyOtp: builder.mutation({
      query: (credentials: { email: string; otp: string }) => ({
        url: "/auth/verify-reset-otp",
        method: "POST",
        body: credentials,
      }),
    }),

    resendOtp: builder.mutation({
      query: (email: string) => ({
        url: "/auth/resend-otp",
        method: "POST",
        body: { email },
      }),
    }),
    resetPassword: builder.mutation({
      query: (passwords: { resetToken: string; newPassword: string }) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: passwords,
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useLoginMutation,
  useForgotPasswordMutation,
  useVerifyOtpMutation,
  useResendOtpMutation,
  useResetPasswordMutation,
} = authApi;
