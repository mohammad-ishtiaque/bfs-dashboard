import React, { useState, useEffect } from "react";
import { Form, Skeleton, Space } from "antd";
import toast from "../../utils/toast";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import AppCard from "../../components/shared/AppCard";
import AppButton from "../../components/shared/AppButton";
import { AppInput } from "../../components/shared";
import { useChangePasswordMutation } from "../../RTK/profile/profileApi";

interface ChangePasswordFormValues {
  currentPassword: string;
  newPassword: string;
  confirmPassword?: string;
}

const ChangePasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(true);
  const [changePassword] = useChangePasswordMutation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (values: ChangePasswordFormValues) => {
    try {
      await changePassword({
        oldPassword: values.currentPassword,
        newPassword: values.newPassword,
      }).unwrap();
      toast.success("Password updated successfully!");
      form.resetFields();
    } catch (error) {
      toast.error(
        "Failed to update password. Please check your current password.",
      );
      console.error("Failed to update password:", error);
    }
  };

  return (
    <div className="">
      <h1 className="flex items-center text-2xl font-bold py-4">
        <button
          onClick={() => navigate(-1)}
          className="mr-3 flex items-center justify-center h-8 w-8 rounded-full bg-white cursor-pointer"
          aria-label="Go back"
        >
          <IoIosArrowBack size={20} />
        </button>
        <span>Change Password</span>
      </h1>

      <AppCard className="p-8 w-full max-w-md">
        {isLoading ? (
          <Space
            direction="vertical"
            size="large"
            style={{ width: "100%", gap: "45px" }}
          >
            <Skeleton.Input active block />
            <Skeleton.Input active block />
            <Skeleton.Input active block />
            <Skeleton.Button active block />
          </Space>
        ) : (
          <div className="">
            {/* Form */}
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
              <Form.Item
                label="Current Password"
                name="currentPassword"
                rules={[{ required: true, message: "Enter current password" }]}
              >
                <AppInput.Password placeholder="Enter current password" />
              </Form.Item>

              <Form.Item
                label="New Password"
                name="newPassword"
                rules={[{ required: true, message: "Enter new password" }]}
              >
                <AppInput.Password placeholder="Enter new password" />
              </Form.Item>

              <Form.Item
                label="Confirm Password"
                name="confirmPassword"
                dependencies={["newPassword"]}
                rules={[
                  { required: true, message: "Confirm new password" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("newPassword") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject("Passwords do not match");
                    },
                  }),
                ]}
              >
                <AppInput.Password placeholder="Confirm new password" />
              </Form.Item>

              <AppButton
                htmlType="submit"
                className="w-full py-4! text-sm! border-none!"
              >
                Update Password
              </AppButton>
            </Form>
          </div>
        )}
      </AppCard>
    </div>
  );
};

export default ChangePasswordPage;
