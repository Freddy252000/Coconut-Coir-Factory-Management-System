import React from 'react';
import { Modal, Descriptions, Tag, Avatar, Row, Col, Statistic, Card } from 'antd';
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  HomeOutlined,
  CalendarOutlined,
  DollarOutlined,
} from '@ant-design/icons';
import type { Employee } from '../../types';
import { format } from 'date-fns';

interface EmployeeModalProps {
  employee: Employee | null;
  visible: boolean;
  onClose: () => void;
}

const EmployeeModal: React.FC<EmployeeModalProps> = ({
  employee,
  visible,
  onClose,
}) => {
  if (!employee) return null;

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'green' : 'red';
  };

  return (
    <Modal
      title={
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <UserOutlined className="text-primary-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-0">
              Employee Details
            </h3>
            <p className="text-sm text-gray-500 mb-0">
              View complete employee information
            </p>
          </div>
        </div>
      }
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
      className="employee-modal"
    >
      <div className="space-y-6">
        {/* Employee Profile Header */}
        <Card className="bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
          <Row gutter={24} align="middle">
            <Col xs={24} md={6} className="text-center">
              <Avatar
                size={120}
                src={employee.avatar}
                icon={<UserOutlined />}
                className="border-4 border-white shadow-lg"
              />
            </Col>
            <Col xs={24} md={18}>
              <div className="space-y-3">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {employee.name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <Tag color="blue" className="text-sm">
                      ID: {employee.employeeId}
                    </Tag>
                    <Tag color={getStatusColor(employee.status)} className="text-sm">
                      {employee.status.toUpperCase()}
                    </Tag>
                  </div>
                </div>
                
                <Row gutter={16}>
                  <Col span={8}>
                    <Statistic
                      title="Department"
                      value={employee.department}
                      valueStyle={{ color: '#0ea5e9', fontSize: '16px' }}
                    />
                  </Col>
                  <Col span={8}>
                    <Statistic
                      title="Position"
                      value={employee.position}
                      valueStyle={{ color: '#0ea5e9', fontSize: '16px' }}
                    />
                  </Col>
                  <Col span={8}>
                    <Statistic
                      title="Monthly Salary"
                      value={employee.salary}
                      prefix={<DollarOutlined />}
                      valueStyle={{ color: '#22c55e', fontSize: '16px' }}
                    />
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </Card>

        {/* Contact Information */}
        <Card title="Contact Information" className="shadow-sm">
          <Row gutter={24}>
            <Col xs={24} md={12}>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <MailOutlined className="text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Email Address</div>
                    <div className="font-medium text-gray-900">{employee.email}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <PhoneOutlined className="text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Phone Number</div>
                    <div className="font-medium text-gray-900">{employee.phone}</div>
                  </div>
                </div>
              </div>
            </Col>
            <Col xs={24} md={12}>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mt-1">
                  <HomeOutlined className="text-orange-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500">Address</div>
                  <div className="font-medium text-gray-900 leading-relaxed">
                    {employee.address}
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Card>

        {/* Employment Details */}
        <Descriptions
          title="Employment Details"
          bordered
          column={2}
          size="small"
        >
          <Descriptions.Item label="Employee ID" span={1}>
            <code className="bg-gray-100 px-2 py-1 rounded text-sm">
              {employee.employeeId}
            </code>
          </Descriptions.Item>
          <Descriptions.Item label="Status" span={1}>
            <Tag color={getStatusColor(employee.status)} className="capitalize">
              {employee.status}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Department" span={1}>
            {employee.department}
          </Descriptions.Item>
          <Descriptions.Item label="Position" span={1}>
            {employee.position}
          </Descriptions.Item>
          <Descriptions.Item label="Monthly Salary" span={1}>
            <span className="font-semibold text-green-600">
              ${employee.salary.toLocaleString()}
            </span>
          </Descriptions.Item>
          <Descriptions.Item label="Join Date" span={1}>
            <div className="flex items-center space-x-2">
              <CalendarOutlined className="text-gray-400" />
              <span>{format(new Date(employee.joinDate), 'MMM dd, yyyy')}</span>
            </div>
          </Descriptions.Item>
          <Descriptions.Item label="Created Date" span={1}>
            <div className="flex items-center space-x-2">
              <CalendarOutlined className="text-gray-400" />
              <span>{format(new Date(employee.createdAt), 'MMM dd, yyyy')}</span>
            </div>
          </Descriptions.Item>
          <Descriptions.Item label="Last Updated" span={1}>
            <div className="flex items-center space-x-2">
              <CalendarOutlined className="text-gray-400" />
              <span>{format(new Date(employee.updatedAt), 'MMM dd, yyyy')}</span>
            </div>
          </Descriptions.Item>
        </Descriptions>
      </div>
    </Modal>
  );
};

export default EmployeeModal;
