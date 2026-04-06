import React from "react";
import { Skeleton } from "antd";
import { FiChevronRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import ProfileImage from "../../components/shared/ProfileImage";
import AppCard from "../../components/shared/AppCard";
import { useGetProfileQuery } from "../../RTK/profile/profileApi";

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetProfileQuery(undefined);

  const profile = data?.data;

  return (
    <div className="">
      <h1 className="text-2xl font-bold py-4">Profile</h1>

      <AppCard className="p-8 w-full max-w-md">
        {isLoading ? (
          <div className="relative">
            <Skeleton.Avatar
              active
              size={96}
              style={{ marginBottom: "1rem" }}
            />
            <Skeleton.Button
              active
              style={{ width: "", marginLeft: "14rem" }}
            />
            <Skeleton.Input
              active
              style={{ width: "200px", marginBottom: "1rem" }}
            />
            <Skeleton.Input
              active
              style={{ width: "250px", marginBottom: "2.5rem" }}
            />
            <Skeleton.Input block active style={{ marginBottom: "1rem" }} />
            <Skeleton.Input block active />
          </div>
        ) : (
          <div className="relative">
            {/* Avatar + Name + Email */}
            <div>
              <ProfileImage
                className="w-24 h-24 mb-4"
                src={profile?.avatarUrl}
              />
              <div>
                <h2 className="text-lg font-bold">{profile?.name}</h2>
                <p className="text-gray-500 text-sm">{profile?.email}</p>
                {profile?.phone && (
                  <p className="text-gray-400 text-sm">{profile?.phone}</p>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-10 space-y-4">
              <button
                onClick={() => navigate("/edit-profile")}
                className="w-full p-4 bg-[#FBFBFB] rounded-xl flex justify-between items-center hover:bg-[#E5E5E5] transition duration-300 text-black cursor-pointer"
              >
                <span className="font-medium">Edit Profile</span>
                <FiChevronRight />
              </button>

              <button
                onClick={() => navigate("/change-password")}
                className="w-full p-4 text-black  bg-[#FBFBFB] rounded-xl flex justify-between items-center hover:bg-[#E5E5E5] transition duration-300 cursor-pointer"
              >
                <span className="font-medium">Change Password</span>
                <FiChevronRight />
              </button>
            </div>
          </div>
        )}
      </AppCard>
    </div>
  );
};

export default ProfilePage;
