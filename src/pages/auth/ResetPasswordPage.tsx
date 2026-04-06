import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form } from "antd";
import toast from "../../utils/toast";
import AppButton from "../../components/shared/AppButton";
import AppInput from "../../components/shared/AppInput";
import { useResetPasswordMutation } from "../../RTK/auth/authApi";

interface ResetPasswordValues {
  newPassword: string;
  confirmPassword: string;
}

const ResetPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [resetPassword] = useResetPasswordMutation();

  const onFinish = async (values: ResetPasswordValues) => {
    setIsLoading(true);
    try {
      const resetToken = localStorage.getItem("resetToken");
      if (!resetToken) {
        toast.error("Session expired. Please start over.");
        navigate("/forgot-password");
        return;
      }

      const res = await resetPassword({
        resetToken,
        newPassword: values.newPassword,
      });

      if (res.data) {
        toast.success("Password reset successfully!");
        localStorage.removeItem("resetEmail");
        localStorage.removeItem("resetToken");
        setTimeout(() => {
          navigate("/login");
        }, 1500);
        return;
      }
      if (res.error) {
        toast.error("Failed to reset password. Please try again.");
      }
    } catch (error: unknown) {
      toast.error("Failed to reset password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#2A2A2A]">Reset Password</h1>
          <p className="text-gray-500 mt-2">Enter your new password below.</p>
        </div>

        <Form
          form={form}
          name="reset_password"
          onFinish={onFinish}
          layout="vertical"
        >
          <Form.Item
            label="New Password"
            name="newPassword"
            rules={[
              {
                required: true,
                message: "Please input your new Password!",
              },
              {
                min: 6,
                message: "Password must be at least 6 characters long",
              },
            ]}
            hasFeedback
          >
            <AppInput.Password placeholder="New Password" className="p-2" />
          </Form.Item>

          <Form.Item
            label="Confirm Password"
            name="confirmPassword"
            dependencies={["newPassword"]}
            hasFeedback
            rules={[
              {
                required: true,
                message: "Please confirm your Password!",
              },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(
                    new Error(
                      "The two passwords that you entered do not match!",
                    ),
                  );
                },
              }),
            ]}
          >
            <AppInput.Password
              placeholder="Confirm New Password"
              className="p-2"
            />
          </Form.Item>

          <Form.Item>
            <AppButton
              type="primary"
              htmlType="submit"
              className="w-full py-3!"
              loading={isLoading}
            >
              {isLoading ? "Resetting Password..." : "Reset Password"}
            </AppButton>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
