import React from 'react';
import { Row, Col, Typography } from 'antd';
import {
  ShoppingOutlined,
  TeamOutlined,
  DollarOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import StatsCard from '../components/dashboard/StatsCard';
import RevenueChart from '../components/dashboard/RevenueChart';
import ProductionChart from '../components/dashboard/ProductionChart';
import RecentActivity from '../components/dashboard/RecentActivity';

const { Title } = Typography;

const Dashboard: React.FC = () => {
  // Mock data - in real app, this would come from API
  const statsData = {
    totalProducts: 156,
    totalEmployees: 48,
    totalSalaryPaid: 125000,
    monthlyRevenue: 89500,
  };

  const revenueData = [
    { month: 'Jan', revenue: 65000, profit: 25000 },
    { month: 'Feb', revenue: 72000, profit: 28000 },
    { month: 'Mar', revenue: 68000, profit: 26000 },
    { month: 'Apr', revenue: 78000, profit: 32000 },
    { month: 'May', revenue: 85000, profit: 35000 },
    { month: 'Jun', revenue: 89500, profit: 38000 },
  ];

  const productionData = [
    { product: 'Coir Mats', production: 450, target: 500 },
    { product: 'Coir Ropes', production: 320, target: 350 },
    { product: 'Coir Brushes', production: 280, target: 300 },
    { product: 'Coir Pads', production: 180, target: 200 },
    { product: 'Coir Fiber', production: 520, target: 600 },
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'product' as const,
      title: 'New Product Added',
      description: 'Premium Coir Mat added to inventory',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      user: 'John Doe',
      status: 'success' as const,
    },
    {
      id: '2',
      type: 'employee' as const,
      title: 'Employee Onboarded',
      description: 'Sarah Wilson joined as Production Manager',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      user: 'HR Team',
      status: 'success' as const,
    },
    {
      id: '3',
      type: 'salary' as const,
      title: 'Salary Processed',
      description: 'Monthly salaries processed for 45 employees',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      user: 'Finance Team',
      status: 'success' as const,
    },
    {
      id: '4',
      type: 'report' as const,
      title: 'Monthly Report Generated',
      description: 'Production report for May 2024 generated',
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      user: 'System',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <Title level={2} className="!mb-2">Dashboard Overview</Title>
        <p className="text-gray-600">Welcome to your factory management dashboard</p>
      </div>

      {/* Stats Cards */}
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <StatsCard
            title="Total Products"
            value={statsData.totalProducts}
            icon={<ShoppingOutlined />}
            color="primary"
            trend={{ value: 12, isPositive: true }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatsCard
            title="Total Employees"
            value={statsData.totalEmployees}
            icon={<TeamOutlined />}
            color="success"
            trend={{ value: 8, isPositive: true }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatsCard
            title="Monthly Revenue"
            value={statsData.monthlyRevenue}
            prefix="$"
            icon={<DollarOutlined />}
            color="secondary"
            trend={{ value: 15, isPositive: true }}
          />
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StatsCard
            title="Salary Paid"
            value={statsData.totalSalaryPaid}
            prefix="$"
            icon={<TrophyOutlined />}
            color="danger"
            trend={{ value: 3, isPositive: false }}
          />
        </Col>
      </Row>

      {/* Charts */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={14}>
          <RevenueChart data={revenueData} />
        </Col>
        <Col xs={24} lg={10}>
          <ProductionChart data={productionData} />
        </Col>
      </Row>

      {/* Recent Activity */}
      <Row gutter={[24, 24]}>
        <Col xs={24}>
          <RecentActivity activities={recentActivities} />
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
