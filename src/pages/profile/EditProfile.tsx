import React, { useState, useEffect } from "react";
import { Form, Skeleton, Space } from "antd";
import { FaCamera } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";
import toast from "../../utils/toast";
import ProfileImage from "../../components/shared/ProfileImage";
import AppCard from "../../components/shared/AppCard";
import { AppButton, AppInput } from "../../components/shared";
import { useUpdateProfileMutation, useGetProfileQuery } from "../../RTK/profile/profileApi";

interface ProfileFormValues {
  firstName: string;
  lastName: string;
  phone: string;
}

const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [preview, setPreview] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [updateProfile, { isLoading: isSubmitting }] =
    useUpdateProfileMutation();
  const { data: profileData } = useGetProfileQuery(undefined);

  useEffect(() => {
    if (profileData) {
      form.setFieldsValue({
        firstName: profileData.data.name.split(" ")[0] || "",
        lastName: profileData.data.name.split(" ")[1] || "",
        phone: profileData.data.phone || "",
      });
      setPreview(profileData.data.avatarUrl || "");
    }
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [profileData]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (values: ProfileFormValues) => {
    try {
      const formData = new FormData();
      formData.append("name", `${values.firstName} ${values.lastName}`.trim());
      formData.append("phone", values.phone);
      if (imageFile) {
        formData.append("image", imageFile);
      }
      await updateProfile(formData).unwrap();
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile.");
      console.error("Failed to update profile:", error);
    }
  };

  return (
    <div>
      <h1 className="flex items-center text-2xl font-bold py-4">
        <button
          onClick={() => navigate(-1)}
          className="mr-3 flex items-center justify-center h-8 w-8 rounded-full bg-white cursor-pointer"
          aria-label="Go back"
        >
          <IoIosArrowBack size={20} />
        </button>
        <span>Update Profile</span>
      </h1>

      <AppCard className="p-8 w-full max-w-md">
        {isLoading ? (
          <div>
            <div className="flex items-center gap-4 mb-6">
              <Skeleton.Avatar active size={96} />
              <Skeleton.Input active style={{ width: "100px" }} />
            </div>
            <Space
              direction="vertical"
              size="large"
              style={{ width: "100%", gap: "45px" }}
            >
              <Skeleton.Input active block />
              <Skeleton.Input active block />
              <Skeleton.Input active block />
              <Skeleton.Input active block />
              <Skeleton.Button active block />
            </Space>
          </div>
        ) : (
          <div>
            {/* Profile Image */}
            <div className="flex items-center gap-4 mb-6">
              <ProfileImage src={preview} className="w-24 h-24" />

              <label className="cursor-pointer flex items-center gap-2 text-sm text-[#09BDC1] font-medium">
                <FaCamera size={18} />
                Edit Photo
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImageChange}
                />
              </label>
            </div>

            {/* Form */}
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
            >
              <Form.Item
                label="First Name"
                name="firstName"
                rules={[{ required: true, message: "Enter first name" }]}
              >
                <AppInput placeholder="First name" />
              </Form.Item>

              <Form.Item
                label="Last Name"
                name="lastName"
                rules={[{ required: true, message: "Enter last name" }]}
              >
                <AppInput placeholder="Last name" />
              </Form.Item>

              <Form.Item
                label="Phone"
                name="phone"
                rules={[{ required: true, message: "Enter phone number" }]}
              >
                <AppInput placeholder="Phone" />
              </Form.Item>

              <AppButton
                htmlType="submit"
                loading={isSubmitting}
                className="w-full py-4! text-sm! border-none!"
              >
                Save Changes
              </AppButton>
            </Form>
          </div>
        )}
      </AppCard>
    </div>
  );
};

export default EditProfile;
