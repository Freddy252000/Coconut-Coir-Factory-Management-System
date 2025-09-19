import React, { useState } from "react";
import {
  Typography,
  message,
  Button,
  Space,
  Modal,
  Card,
  Row,
  Col,
  Statistic,
} from "antd";
import {
  DollarOutlined,
  DownloadOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import SalaryTable from "../components/salary/SalaryTable";
import type { SalaryRecord, Employee } from "../types";

const { Title } = Typography;

const Salary: React.FC = () => {
  // Mock employees data
  const employees: Employee[] = [
    {
      id: "1",
      employeeId: "EMP001",
      name: "John Smith",
      email: "john.smith@coirfactory.com",
      phone: "+1-555-0101",
      department: "Production",
      position: "Production Manager",
      salary: 5500,
      joinDate: new Date("2023-01-15"),
      status: "active",
      address: "123 Main Street, Springfield, IL 62701",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      createdAt: new Date("2023-01-15"),
      updatedAt: new Date("2024-06-01"),
    },
    {
      id: "2",
      employeeId: "EMP002",
      name: "Sarah Wilson",
      email: "sarah.wilson@coirfactory.com",
      phone: "+1-555-0102",
      department: "Quality Control",
      position: "QC Manager",
      salary: 4800,
      joinDate: new Date("2023-03-20"),
      status: "active",
      address: "456 Oak Avenue, Springfield, IL 62702",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      createdAt: new Date("2023-03-20"),
      updatedAt: new Date("2024-05-15"),
    },
    {
      id: "3",
      employeeId: "EMP003",
      name: "Michael Johnson",
      email: "michael.johnson@coirfactory.com",
      phone: "+1-555-0103",
      department: "Sales",
      position: "Sales Manager",
      salary: 5200,
      joinDate: new Date("2023-02-10"),
      status: "active",
      address: "789 Pine Street, Springfield, IL 62703",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      createdAt: new Date("2023-02-10"),
      updatedAt: new Date("2024-04-20"),
    },
    {
      id: "4",
      employeeId: "EMP004",
      name: "Emily Davis",
      email: "emily.davis@coirfactory.com",
      phone: "+1-555-0104",
      department: "HR",
      position: "HR Manager",
      salary: 4900,
      joinDate: new Date("2023-04-05"),
      status: "active",
      address: "321 Elm Street, Springfield, IL 62704",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      createdAt: new Date("2023-04-05"),
      updatedAt: new Date("2024-03-10"),
    },
  ];

  const [salaryRecords, setSalaryRecords] = useState<SalaryRecord[]>([
    {
      id: "1",
      employeeId: "1",
      employee: employees[0],
      month: "June",
      year: 2024,
      basicSalary: 5500,
      allowances: 500,
      deductions: 200,
      netSalary: 5800,
      status: "paid",
      paidDate: new Date("2024-06-30"),
      createdAt: new Date("2024-06-01"),
      updatedAt: new Date("2024-06-30"),
    },
    {
      id: "2",
      employeeId: "2",
      employee: employees[1],
      month: "June",
      year: 2024,
      basicSalary: 4800,
      allowances: 400,
      deductions: 150,
      netSalary: 5050,
      status: "paid",
      paidDate: new Date("2024-06-30"),
      createdAt: new Date("2024-06-01"),
      updatedAt: new Date("2024-06-30"),
    },
    {
      id: "3",
      employeeId: "3",
      employee: employees[2],
      month: "June",
      year: 2024,
      basicSalary: 5200,
      allowances: 600,
      deductions: 180,
      netSalary: 5620,
      status: "pending",
      createdAt: new Date("2024-06-01"),
      updatedAt: new Date("2024-06-01"),
    },
    {
      id: "4",
      employeeId: "4",
      employee: employees[3],
      month: "June",
      year: 2024,
      basicSalary: 4900,
      allowances: 450,
      deductions: 160,
      netSalary: 5190,
      status: "pending",
      createdAt: new Date("2024-06-01"),
      updatedAt: new Date("2024-06-01"),
    },
    {
      id: "5",
      employeeId: "1",
      employee: employees[0],
      month: "May",
      year: 2024,
      basicSalary: 5500,
      allowances: 500,
      deductions: 200,
      netSalary: 5800,
      status: "paid",
      paidDate: new Date("2024-05-31"),
      createdAt: new Date("2024-05-01"),
      updatedAt: new Date("2024-05-31"),
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleView = (record: SalaryRecord) => {
    Modal.info({
      title: "Salary Details",
      width: 600,
      content: (
        <div className="space-y-4 mt-4">
          <div className="flex items-center space-x-3 mb-4">
            <img
              src={record.employee.avatar}
              alt={record.employee.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <h4 className="font-semibold text-gray-900">
                {record.employee.name}
              </h4>
              <p className="text-sm text-gray-500">
                {record.employee.department} - {record.employee.position}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Period</p>
              <p className="font-medium">
                {record.month} {record.year}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className="font-medium capitalize">{record.status}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Basic Salary</p>
              <p className="font-medium">
                ${record.basicSalary.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Allowances</p>
              <p className="font-medium text-green-600">
                +${record.allowances.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Deductions</p>
              <p className="font-medium text-red-600">
                -${record.deductions.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Net Salary</p>
              <p className="font-bold text-lg text-primary-600">
                ${record.netSalary.toLocaleString()}
              </p>
            </div>
          </div>

          {record.paidDate && (
            <div>
              <p className="text-sm text-gray-500">Paid Date</p>
              <p className="font-medium">
                {new Date(record.paidDate).toLocaleDateString()}
              </p>
            </div>
          )}
        </div>
      ),
    });
  };

  const handleProcessPayment = (id: string) => {
    setLoading(true);

    setTimeout(() => {
      setSalaryRecords((records) =>
        records.map((record) =>
          record.id === id
            ? {
                ...record,
                status: "paid",
                paidDate: new Date(),
                updatedAt: new Date(),
              }
            : record
        )
      );
      message.success("Payment processed successfully");
      setLoading(false);
    }, 1000);
  };

  const handleGeneratePayroll = () => {
    message.info("Payroll generation functionality will be implemented");
  };

  const handleExport = () => {
    message.info("Export functionality will be implemented");
  };

  // Calculate statistics
  const totalEmployees = employees.filter((e) => e.status === "active").length;
  const currentMonthRecords = salaryRecords.filter(
    (r) => r.month === "June" && r.year === 2024
  );
  const paidRecords = currentMonthRecords.filter((r) => r.status === "paid");
  const pendingRecords = currentMonthRecords.filter(
    (r) => r.status === "pending"
  );
  const totalPaid = paidRecords.reduce((sum, r) => sum + r.netSalary, 0);
  const totalPending = pendingRecords.reduce((sum, r) => sum + r.netSalary, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Title level={2} className="!mb-2">
            Salary Management
          </Title>
          <p className="text-gray-600">
            Manage employee salaries and payroll processing
          </p>
        </div>
        <Space>
          <Button
            icon={<DownloadOutlined />}
            onClick={handleExport}
            className="shadow-sm"
          >
            Export
          </Button>
          <Button
            type="primary"
            icon={<DollarOutlined />}
            onClick={handleGeneratePayroll}
            className="shadow-sm"
          >
            Generate Payroll
          </Button>
        </Space>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Total Employees"
              value={totalEmployees}
              prefix={<TeamOutlined className="text-primary-600" />}
              valueStyle={{ color: "#0ea5e9" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Paid This Month"
              value={totalPaid}
              prefix="$"
              suffix={`(${paidRecords.length})`}
              valueStyle={{ color: "#22c55e" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Pending Payments"
              value={totalPending}
              prefix="$"
              suffix={`(${pendingRecords.length})`}
              valueStyle={{ color: "#f59e0b" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Total Payroll"
              value={totalPaid + totalPending}
              prefix="$"
              valueStyle={{ color: "#8b5cf6" }}
            />
          </Card>
        </Col>
      </Row>

      <SalaryTable
        salaryRecords={salaryRecords}
        loading={loading}
        onView={handleView}
        onProcessPayment={handleProcessPayment}
        onGeneratePayroll={handleGeneratePayroll}
      />
    </div>
  );
};

export default Salary;
