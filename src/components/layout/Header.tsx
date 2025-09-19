import React from "react";
import {
  Layout,
  Avatar,
  Dropdown,
  Badge,
  Button,
  Typography,
  message,
} from "antd";
import {
  BellOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import type { MenuProps } from "antd";

const { Header: AntHeader } = Layout;
const { Text } = Typography;

interface HeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ collapsed, onToggle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleMenuClick: MenuProps["onClick"] = ({ key }) => {
    switch (key) {
      case "profile":
        message.info("Profile page will be implemented");
        break;
      case "settings":
        navigate("/settings");
        break;
      case "logout":
        logout();
        message.success("Logged out successfully");
        navigate("/login");
        break;
    }
  };

  const userMenuItems: MenuProps["items"] = [
    {
      key: "profile",
      label: "Profile",
      icon: <UserOutlined />,
    },
    {
      key: "settings",
      label: "Settings",
      icon: <SettingOutlined />,
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      label: "Logout",
      icon: <LogoutOutlined />,
      danger: true,
    },
  ];

  return (
    <AntHeader className="bg-white shadow-sm border-b border-gray-200 px-6 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggle}
          className="text-gray-600 hover:text-primary-600 hover:bg-gray-50"
        />
        <div className="hidden md:block">
          <Text className="text-gray-600 text-sm">
            Welcome back,{" "}
            <span className="font-semibold text-gray-900">
              {user?.name || "User"}
            </span>
          </Text>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <Badge count={5} size="small">
          <Button
            type="text"
            icon={<BellOutlined />}
            className="text-gray-600 hover:text-primary-600 hover:bg-gray-50"
          />
        </Badge>

        <Dropdown
          menu={{ items: userMenuItems, onClick: handleMenuClick }}
          placement="bottomRight"
          arrow
        >
          <div className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 px-3 py-2 rounded-lg transition-colors">
            <Avatar
              size="default"
              src={user?.avatar}
              icon={<UserOutlined />}
              className="border-2 border-primary-200"
            />
            <div className="hidden md:block">
              <Text className="text-sm font-medium text-gray-900 block">
                {user?.name || "User"}
              </Text>
              <Text className="text-xs text-gray-500">
                {user?.role || "User"}
              </Text>
            </div>
          </div>
        </Dropdown>
      </div>
    </AntHeader>
  );
};

export default Header;
