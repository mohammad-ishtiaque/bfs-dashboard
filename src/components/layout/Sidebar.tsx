import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { sidebarLinks } from "../../constants/sidebarData";
import Logo from "../../assets/images/logo.png";
import toast from "../../utils/toast";
import { LuChevronDown, LuChevronUp } from "react-icons/lu";

const Sidebar: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [settingsOpen, setSettingsOpen] = useState(() => {
    const savedState = localStorage.getItem("settingsOpen");
    return savedState === "true";
  });

  useEffect(() => {
    localStorage.setItem("settingsOpen", settingsOpen.toString());
  }, [settingsOpen]);

  const handleSettingsClick = (e: React.MouseEvent, link: any) => {
    if (link.label === "Settings") {
      e.preventDefault();
      setSettingsOpen((prev) => !prev);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  const userRole = localStorage.getItem("userRole") || "ADMIN";

  const regularLinks = sidebarLinks.filter((link) => {
    if (link.type === "logout") return false;
    if (link.allowedRoles && !link.allowedRoles.includes(userRole))
      return false;
    return true;
  });

  const logoutLink = sidebarLinks.find((link) => link.type === "logout");

  return (
    <div className="p-4 pr-0">
      {/* sidebar container: w-[280px] bg-white p-6 flex flex-col h-[96vh] */}
      <div className="w-[280px] bg-white p-6 pt-0 flex flex-col h-[96vh] rounded-xl shadow-xs">
        {/* LOGO */}
        <div className="h-32 w-auto flex flex-col items-center justify-center">
          <img src={Logo} alt="Logo" className="h-full w-auto" />
        </div>

        {/* MENU */}
        <div className="flex flex-col justify-between grow">
          <ul className="list-none p-0 m-0">
            {regularLinks.map((link) => {
              const isChildActive = link.children?.some(
                (child) => pathname === child.path,
              );
              const isActive =
                pathname === link.path ||
                (link.activePaths && link.activePaths.includes(pathname)) ||
                isChildActive;

              return (
                <li key={link.label} className="mb-3">
                  <Link
                    to={link.children ? "#" : link.path}
                    onClick={(e) => handleSettingsClick(e, link)}
                    className={`flex items-center justify-between w-full no-underline py-4 px-4 rounded-md transition-all duration-200 ease-in-out [&_svg]:mr-3 [&_svg]:text-xl ${
                      isActive
                        ? "bg-[#09BDC1] text-white"
                        : "bg-[#FBFBFB] text-black hover:bg-[#E5E5E5]"
                    }`}
                  >
                    <div className="flex items-center space-x-2 text-sm font-medium">
                      {link.icon}
                      <span>{link.label}</span>
                    </div>
                    {link.children &&
                      link.label === "Settings" &&
                      (settingsOpen ? <LuChevronUp /> : <LuChevronDown />)}
                  </Link>
                  {link.children && settingsOpen && (
                    <ul className="list-none p-0 mt-3 ml-6">
                      {link.children.map((child) => {
                        const isSubActive = pathname === child.path;
                        return (
                          <li key={child.label} className="mb-3">
                            <Link
                              to={child.path}
                              className={`flex items-center space-x-3 text-sm font-medium no-underline py-4 px-4 rounded-md transition-all duration-200 ease-in-out [&_svg]:mr-3 [&_svg]:text-xl ${
                                isSubActive
                                  ? "text-[#09bec1] bg-[#FBFBFB]"
                                  : "bg-[#FBFBFB] text-black"
                              }`}
                            >
                              {child.icon}
                              <span>{child.label}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* LOGOUT */}
        {logoutLink && (
          <div className="mt-4">
            <ul className="list-none p-0 m-0">
              <li className="mb-3">
                <Link
                  to={logoutLink.path}
                  onClick={handleLogout}
                  className="flex items-center justify-between w-full no-underline py-4 px-4 rounded-md bg-[#FBFBFB] text-black transition-colors duration-200 hover:bg-[#E5E5E5] [&_svg]:mr-3 [&_svg]:text-xl"
                >
                  <div className="flex items-center space-x-3 text-sm font-medium">
                    {logoutLink.icon}
                    <span>{logoutLink.label}</span>
                  </div>
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
