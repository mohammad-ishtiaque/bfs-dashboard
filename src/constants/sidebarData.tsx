import React from "react";
import {
  LuUsers,
  LuLayoutGrid,
  LuShieldCheck,
  LuSettings,
  LuLogOut,
  LuHeadphones,
  LuFileText,
  LuShieldQuestion,
  // LuCircleHelp,
  LuLayoutDashboard,
} from "react-icons/lu";
import { MdReportGmailerrorred } from "react-icons/md";

interface SidebarLink {
  label: string;
  path: string;
  icon: React.ReactNode;
  type?: string;
  activePaths?: string[];
  children?: SidebarLink[];
  allowedRoles?: string[];
}

export const sidebarLinks: SidebarLink[] = [
  {
    label: "Dashboard",
    path: "/",
    icon: <LuLayoutDashboard />,
  },
  {
    label: "Users Management",
    path: "/users",
    icon: <LuUsers />,
  },
  {
    label: "Content Management",
    path: "/content",
    icon: <LuLayoutGrid />,
  },
  {
    label: "Report",
    path: "/report",
    icon: <MdReportGmailerrorred />,
  },
  {
    label: "Admin Management",
    path: "/admins",
    icon: <LuShieldCheck />,
    allowedRoles: ["SUPER_ADMIN"],
  },
  {
    label: "Settings",
    path: "#",
    icon: <LuSettings />,
    children: [
      {
        label: "Contact & Support",
        path: "/contact",
        icon: <LuHeadphones />,
      },
      {
        label: "Terms & Conditions",
        path: "/terms",
        icon: <LuFileText />,
      },
      {
        label: "Privacy Policy",
        path: "/privacy",
        icon: <LuShieldQuestion />,
      },
      // {
      //   label: "FAQs",
      //   path: "/faqs",
      //   icon: <LuCircleHelp />,
      // },
    ],
  },
  {
    label: "Logout",
    icon: <LuLogOut className="text-red-500" />,
    type: "logout",
    path: "",
  },
];
