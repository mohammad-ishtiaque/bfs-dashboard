import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Checkbox } from "antd";
import { AppButton, AppInput } from "../../components/shared";
import bfsLogo from "../../assets/images/logo.png";
import toast from "../../utils/toast";
import { useLoginMutation } from "../../RTK/auth/authApi";

interface LoginValues {
  email: string;
  password?: string;
  remember?: boolean;
}

const LoginPage: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [login] = useLoginMutation();

  const ALLOWED_ROLES = ["SUPER_ADMIN", "ADMIN"];

  const onFinish = async ({ email, password }: LoginValues) => {
    setIsLoading(true);
    try {
      const res = await login({ email, password });
      if (res.data) {
        const { accessToken, user } = res.data.data;

        if (!ALLOWED_ROLES.includes(user.role)) {
          toast.error("Access denied. You do not have permission to log in.");
          return;
        }

        localStorage.setItem("authToken", accessToken);
        localStorage.setItem("userName", user.name);
        localStorage.setItem("userRole", user.role);
        toast.success("Login Successful!");
        navigate("/", { replace: true });
        return;
      }
      if (res.error) {
        toast.error("Invalid credentials. Please try again.");
      }
    } catch (err: unknown) {
      toast.error("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="text-center">
          <img className="w-auto h-40 mx-auto" src={bfsLogo} alt="bfs Logo" />
        </div>

        <Form
          form={form}
          name="login"
          initialValues={{
            remember: false,
            email: "superadminsakib@yopmail.com",
            password: "securepass",
          }}
          onFinish={onFinish}
          layout="vertical"
        >
          <Form.Item
            label="Email Address"
            name="email"
            rules={[
              {
                required: true,
                message: "Please input your Email!",
              },
            ]}
          >
            <AppInput placeholder="Enter your email" className="p-2" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              {
                required: true,
                message: "Please input your Password!",
              },
            ]}
          >
            <AppInput.Password
              placeholder="Enter your password"
              className="p-2"
            />
          </Form.Item>

          <Form.Item>
            <div className="flex items-center justify-between">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Remember me</Checkbox>
              </Form.Item>
              <Link
                to="/forgot-password"
                className="text-sm text-[#2A2A2A]! hover:underline!"
              >
                Forgot Password?
              </Link>
            </div>
          </Form.Item>

          <Form.Item>
            <AppButton
              type="primary"
              htmlType="submit"
              className="w-full py-3! text-lg!"
              loading={isLoading}
            >
              Login
            </AppButton>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default LoginPage;
