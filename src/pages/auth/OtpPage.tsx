import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form } from "antd";
import toast from "../../utils/toast";
import { AppButton, AppInput } from "../../components/shared";
import { useVerifyOtpMutation, useResendOtpMutation } from "../../RTK/auth/authApi";

const OtpPage: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [verifyOtp] = useVerifyOtpMutation();
  const [resendOtp] = useResendOtpMutation();

  const onFinish = async (_values: { otp: string }) => {
    setIsLoading(true);
    try {
      const email = localStorage.getItem("resetEmail");
      if (!email) {
        toast.error("Email not found. Please try forgot password again.");
        navigate("/forgot-password");
        return;
      }
      const res = await verifyOtp({ email, otp: String(_values.otp) });
      if (res.data) {
        localStorage.setItem("resetToken", res.data.data.resetToken);
        toast.success("OTP verified successfully!");
        setTimeout(() => {
          navigate("/reset-password");
        }, 1500);
      }
    } catch (error: any) {
      toast.error("Invalid OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsResending(true);
    try {
      const email = localStorage.getItem("resetEmail");
      if (email) {
        await resendOtp(email);
        toast.success("OTP resent to your email successfully!");
      } else {
        toast.error("Could not find email to resend OTP.");
        navigate("/forgot-password");
      }
    } catch (error: any) {
      toast.error("Failed to resend OTP.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-[#2A2A2A]">Enter OTP</h1>
          <p className="text-gray-500 mt-2">
            A 6-digit code has been sent to your email.
          </p>
        </div>

        <Form
          form={form}
          name="otp_verification"
          onFinish={onFinish}
          className="justify-items-center"
        >
          <Form.Item
            name="otp"
            rules={[
              {
                required: true,
                message: "Please input the OTP!",
              },
              {
                len: 6,
                message: "OTP must be 6 digits long!",
              },
            ]}
          >
            <AppInput.Otp length={6} className="" />
          </Form.Item>

          <Form.Item className="w-full">
            <AppButton
              variant="primary"
              htmlType="submit"
              className="w-full py-3!"
              loading={isLoading}
            >
              {isLoading ? "Verifying..." : "Verify"}
            </AppButton>
          </Form.Item>
        </Form>
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Didn't receive the code?{" "}
            <button
              onClick={handleResend}
              className="text-[#2A2A2A] hover:underline cursor-pointer"
              disabled={isResending}
            >
              {isResending ? "Resending..." : "Resend OTP"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default OtpPage;
