import React from 'react';
import { Card, List, Avatar, Typography, Tag, Button } from 'antd';
import {
  ShoppingOutlined,
  TeamOutlined,
  DollarOutlined,
  FileTextOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import { formatDistanceToNow } from 'date-fns';

const { Title, Text } = Typography;

interface Activity {
  id: string;
  type: 'product' | 'employee' | 'salary' | 'report';
  title: string;
  description: string;
  timestamp: Date;
  user: string;
  status?: 'success' | 'warning' | 'error';
}

interface RecentActivityProps {
  activities: Activity[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ activities }) => {
  const getIcon = (type: Activity['type']) => {
    const iconMap = {
      product: <ShoppingOutlined />,
      employee: <TeamOutlined />,
      salary: <DollarOutlined />,
      report: <FileTextOutlined />,
    };
    return iconMap[type];
  };

  const getStatusColor = (status?: Activity['status']) => {
    const colorMap = {
      success: 'green',
      warning: 'orange',
      error: 'red',
    };
    return status ? colorMap[status] : 'blue';
  };

  return (
    <Card className="h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <Title level={4} className="!mb-1">Recent Activity</Title>
          <Text className="text-gray-600 text-sm">Latest system activities</Text>
        </div>
        <Button 
          type="text" 
          icon={<EyeOutlined />}
          className="text-primary-600 hover:text-primary-700"
        >
          View All
        </Button>
      </div>

      <List
        itemLayout="horizontal"
        dataSource={activities}
        renderItem={(item) => (
          <List.Item className="!px-0 !py-3 border-b border-gray-100 last:border-b-0">
            <List.Item.Meta
              avatar={
                <Avatar
                  icon={getIcon(item.type)}
                  className="bg-primary-100 text-primary-600"
                />
              }
              title={
                <div className="flex items-center justify-between">
                  <Text className="font-medium text-gray-900">{item.title}</Text>
                  {item.status && (
                    <Tag color={getStatusColor(item.status)} className="ml-2">
                      {item.status}
                    </Tag>
                  )}
                </div>
              }
              description={
                <div className="space-y-1">
                  <Text className="text-gray-600 text-sm block">
                    {item.description}
                  </Text>
                  <div className="flex items-center justify-between">
                    <Text className="text-gray-500 text-xs">
                      by {item.user}
                    </Text>
                    <Text className="text-gray-500 text-xs">
                      {formatDistanceToNow(item.timestamp, { addSuffix: true })}
                    </Text>
                  </div>
                </div>
              }
            />
          </List.Item>
        )}
      />
    </Card>
  );
};

export default RecentActivity;
