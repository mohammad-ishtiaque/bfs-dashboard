import React from "react";
import { useNavigate } from "react-router-dom";
import { useGetProfileQuery } from "../../RTK/profile/profileApi";

const AppHeader: React.FC = () => {
  const navigate = useNavigate();
  const { data } = useGetProfileQuery(undefined);

  const profile = data?.data;
  const userName = profile?.name ?? "Admin";
  const avatarUrl = profile?.avatarUrl ?? "https://placehold.net/avatar.svg";

  return (
    <header className="w-full p-4 pb-0">
      <div className="flex items-center justify-between shadow-xs bg-white px-4 rounded-xl py-5">
        <div className="flex flex-col items-start">
          <h1 className="text-xl font-semibold">
            Welcome back, <span className="text-[#09BDC1]">{userName}</span>👋
          </h1>
          <p className="text-xs text-gray-500">Manage your store here</p>
        </div>
        <div className="flex items-center space-x-3">
          <h3 className="font-semibold text-sm">{userName}</h3>
          <img
            src={avatarUrl}
            alt={userName}
            className="h-10 w-10 cursor-pointer object-cover rounded-full"
            onClick={() => navigate("/profile")}
          />
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
