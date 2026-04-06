import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form } from "antd";
import toast from "../../utils/toast";
import { AppButton, AppInput } from "../../components/shared";
import { useForgotPasswordMutation } from "../../RTK/auth/authApi";

const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [forgotPassword] = useForgotPasswordMutation();

  const onFinish = async (values: { email: string }) => {
    setIsLoading(true);
    try {
      const res = await forgotPassword(values);
      if (res.data) {
        toast.success("OTP sent to your email!");
        localStorage.setItem("resetEmail", values.email);
        setTimeout(() => {
          navigate("/otp");
        }, 1500);
      }
    } catch (error: any) {
      toast.error("Failed to send OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#2A2A2A]">Forgot Password</h1>
          <p className="text-gray-500 mt-2">
            Enter your email to receive the OTP.
          </p>
        </div>

        <Form
          form={form}
          name="forgot_password"
          onFinish={onFinish}
          layout="vertical"
          initialValues={{
            email: "",
          }}
        >
          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              {
                required: true,
                message: "Please input your Email!",
              },
              {
                type: "email",
                message: "The input is not valid E-mail!",
              },
            ]}
          >
            <AppInput placeholder="Email Address" className="p-2" />
          </Form.Item>

          <Form.Item>
            <AppButton
              type="primary"
              htmlType="submit"
              className="w-full py-3!"
              loading={isLoading}
            >
              {isLoading ? "Sending OTP..." : "GET OTP"}
            </AppButton>
          </Form.Item>
        </Form>
        <div className="text-center mt-6">
          <Link
            to="/login"
            className="text-sm text-[#2A2A2A]! hover:underline!"
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
