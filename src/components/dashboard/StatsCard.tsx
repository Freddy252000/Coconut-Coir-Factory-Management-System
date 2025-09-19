import React from 'react';
import { Card, Statistic, Typography } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

const { Text } = Typography;

interface StatsCardProps {
  title: string;
  value: number | string;
  prefix?: React.ReactNode;
  suffix?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon: React.ReactNode;
  color: 'primary' | 'secondary' | 'success' | 'danger';
  loading?: boolean;
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  prefix,
  suffix,
  trend,
  icon,
  color,
  loading = false,
}) => {
  const colorClasses = {
    primary: 'from-blue-500 to-blue-600',
    secondary: 'from-yellow-500 to-yellow-600',
    success: 'from-green-500 to-green-600',
    danger: 'from-red-500 to-red-600',
  };

  const bgClasses = {
    primary: 'from-blue-50 to-blue-100',
    secondary: 'from-yellow-50 to-yellow-100',
    success: 'from-green-50 to-green-100',
    danger: 'from-red-50 to-red-100',
  };

  return (
    <Card
      className="hover:shadow-lg transition-all duration-300 border-0 overflow-hidden"
      loading={loading}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${bgClasses[color]} opacity-50`} />
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center text-white shadow-lg`}>
            {icon}
          </div>
          {trend && (
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
              trend.isPositive 
                ? 'bg-green-100 text-green-800' 
                : 'bg-red-100 text-red-800'
            }`}>
              {trend.isPositive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
              <span>{Math.abs(trend.value)}%</span>
            </div>
          )}
        </div>
        
        <div className="space-y-1">
          <Text className="text-gray-600 text-sm font-medium block">
            {title}
          </Text>
          <Statistic
            value={value}
            prefix={prefix}
            suffix={suffix}
            valueStyle={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#1f2937',
            }}
          />
        </div>
      </div>
    </Card>
  );
};

export default StatsCard;
