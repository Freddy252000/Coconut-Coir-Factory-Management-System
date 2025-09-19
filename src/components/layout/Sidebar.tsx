import React from 'react';
import { Layout, Menu, Typography } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  ShoppingOutlined,
  TeamOutlined,
  DollarOutlined,
  FileTextOutlined,
  SettingOutlined,
  BarChartOutlined,
} from '@ant-design/icons';
import type { MenuItem } from '../../types';

const { Sider } = Layout;
const { Title } = Typography;

interface SidebarProps {
  collapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems: MenuItem[] = [
    {
      key: '/',
      label: 'Dashboard',
      icon: <DashboardOutlined />,
      path: '/',
    },
    {
      key: '/products',
      label: 'Products',
      icon: <ShoppingOutlined />,
      path: '/products',
    },
    {
      key: '/employees',
      label: 'Employees',
      icon: <TeamOutlined />,
      path: '/employees',
    },
    {
      key: '/salary',
      label: 'Salary Management',
      icon: <DollarOutlined />,
      path: '/salary',
    },
    {
      key: '/reports',
      label: 'Reports & Analytics',
      icon: <BarChartOutlined />,
      path: '/reports',
    },
    {
      key: '/documents',
      label: 'Documents',
      icon: <FileTextOutlined />,
      path: '/documents',
    },
    {
      key: '/settings',
      label: 'Settings',
      icon: <SettingOutlined />,
      path: '/settings',
    },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={280}
      collapsedWidth={80}
      className="bg-white shadow-lg"
    >
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
            <ShoppingOutlined className="text-white text-lg" />
          </div>
          {!collapsed && (
            <div>
              <Title level={4} className="!mb-0 !text-gray-900">
                Coir Factory
              </Title>
              <p className="text-xs text-gray-500 !mb-0">Management System</p>
            </div>
          )}
        </div>
      </div>

      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        onClick={handleMenuClick}
        className="border-none mt-4"
        items={menuItems.map(item => ({
          key: item.key,
          icon: item.icon,
          label: item.label,
        }))}
      />

      {!collapsed && (
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-gradient-to-r from-primary-50 to-primary-100 p-4 rounded-lg border border-primary-200">
            <div className="text-center">
              <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-2">
                <BarChartOutlined className="text-white text-sm" />
              </div>
              <p className="text-xs font-medium text-primary-900 mb-1">
                Monthly Report
              </p>
              <p className="text-xs text-primary-700">
                Generate your monthly factory report
              </p>
            </div>
          </div>
        </div>
      )}
    </Sider>
  );
};

export default Sidebar;
