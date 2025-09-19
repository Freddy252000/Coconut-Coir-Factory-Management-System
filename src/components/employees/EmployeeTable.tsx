import React, { useState } from 'react';
import {
  Table,
  Button,
  Space,
  Tag,
  Avatar,
  Tooltip,
  Popconfirm,
  Input,
  Select,
  Row,
  Col,
  Card,
} from 'antd';
import {
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  PlusOutlined,
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { Employee } from '../../types';
import { format } from 'date-fns';

const { Search } = Input;
const { Option } = Select;

interface EmployeeTableProps {
  employees: Employee[];
  loading?: boolean;
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
  onView: (employee: Employee) => void;
  onAdd: () => void;
}

const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  loading = false,
  onEdit,
  onDelete,
  onView,
  onAdd,
}) => {
  const [searchText, setSearchText] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('');

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'green' : 'red';
  };

  const columns: ColumnsType<Employee> = [
    {
      title: 'Employee',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div className="flex items-center space-x-3">
          <Avatar
            size={48}
            src={record.avatar}
            icon={<UserOutlined />}
            className="bg-primary-100 text-primary-600"
          />
          <div>
            <div className="font-medium text-gray-900">{text}</div>
            <div className="text-sm text-gray-500">ID: {record.employeeId}</div>
          </div>
        </div>
      ),
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Contact',
      key: 'contact',
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-sm">
            <MailOutlined className="text-gray-400" />
            <span className="text-gray-700">{record.email}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <PhoneOutlined className="text-gray-400" />
            <span className="text-gray-700">{record.phone}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Department',
      dataIndex: 'department',
      key: 'department',
      render: (department, record) => (
        <div>
          <div className="font-medium text-gray-900">{department}</div>
          <div className="text-sm text-gray-500">{record.position}</div>
        </div>
      ),
      filters: [
        { text: 'Production', value: 'Production' },
        { text: 'Quality Control', value: 'Quality Control' },
        { text: 'Administration', value: 'Administration' },
        { text: 'Sales', value: 'Sales' },
        { text: 'HR', value: 'HR' },
      ],
      onFilter: (value, record) => record.department === value,
    },
    {
      title: 'Salary',
      dataIndex: 'salary',
      key: 'salary',
      render: (salary) => (
        <span className="font-semibold text-gray-900">
          ${salary.toLocaleString()}
        </span>
      ),
      sorter: (a, b) => a.salary - b.salary,
    },
    {
      title: 'Join Date',
      dataIndex: 'joinDate',
      key: 'joinDate',
      render: (date) => format(new Date(date), 'MMM dd, yyyy'),
      sorter: (a, b) => new Date(a.joinDate).getTime() - new Date(b.joinDate).getTime(),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={getStatusColor(status)} className="capitalize">
          {status}
        </Tag>
      ),
      filters: [
        { text: 'Active', value: 'active' },
        { text: 'Inactive', value: 'inactive' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Details">
            <Button
              type="text"
              icon={<EyeOutlined />}
              onClick={() => onView(record)}
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
            />
          </Tooltip>
          <Tooltip title="Edit Employee">
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => onEdit(record)}
              className="text-green-600 hover:text-green-700 hover:bg-green-50"
            />
          </Tooltip>
          <Tooltip title="Delete Employee">
            <Popconfirm
              title="Are you sure you want to delete this employee?"
              onConfirm={() => onDelete(record.id)}
              okText="Yes"
              cancelText="No"
            >
              <Button
                type="text"
                icon={<DeleteOutlined />}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              />
            </Popconfirm>
          </Tooltip>
        </Space>
      ),
    },
  ];

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = employee.name.toLowerCase().includes(searchText.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchText.toLowerCase()) ||
                         employee.employeeId.toLowerCase().includes(searchText.toLowerCase());
    const matchesDepartment = !departmentFilter || employee.department === departmentFilter;
    const matchesStatus = !statusFilter || employee.status === statusFilter;
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const departments = [...new Set(employees.map(e => e.department))];

  return (
    <Card className="shadow-sm">
      <div className="mb-6">
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8}>
            <Search
              placeholder="Search employees..."
              allowClear
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full"
            />
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Select
              placeholder="Department"
              allowClear
              value={departmentFilter}
              onChange={setDepartmentFilter}
              className="w-full"
            >
              {departments.map(department => (
                <Option key={department} value={department}>
                  {department}
                </Option>
              ))}
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Select
              placeholder="Status"
              allowClear
              value={statusFilter}
              onChange={setStatusFilter}
              className="w-full"
            >
              <Option value="active">Active</Option>
              <Option value="inactive">Inactive</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={8} className="text-right">
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={onAdd}
              className="shadow-sm"
            >
              Add Employee
            </Button>
          </Col>
        </Row>
      </div>

      <Table
        columns={columns}
        dataSource={filteredEmployees}
        rowKey="id"
        loading={loading}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} employees`,
        }}
        className="shadow-sm"
      />
    </Card>
  );
};

export default EmployeeTable;
