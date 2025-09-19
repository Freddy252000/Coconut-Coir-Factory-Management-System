import React, { useState } from "react";
import {
  Typography,
  Card,
  Row,
  Col,
  Button,
  Space,
  DatePicker,
  Select,
  Statistic,
  Table,
} from "antd";
import {
  DownloadOutlined,
  FileTextOutlined,
  BarChartOutlined,
  DollarOutlined,
  TeamOutlined,
  ShoppingOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import RevenueChart from "../components/dashboard/RevenueChart";
import ProductionChart from "../components/dashboard/ProductionChart";
import type { ColumnsType } from "antd/es/table";

const { Title } = Typography;
const { RangePicker } = DatePicker;
const { Option } = Select;

interface ReportData {
  id: string;
  name: string;
  type: string;
  period: string;
  generatedDate: string;
  status: "completed" | "pending" | "failed";
}

const Reports: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly");
  const [loading, setLoading] = useState(false);

  // Mock data for reports
  const reportsData: ReportData[] = [
    {
      id: "1",
      name: "Monthly Production Report",
      type: "Production",
      period: "June 2024",
      generatedDate: "2024-07-01",
      status: "completed",
    },
    {
      id: "2",
      name: "Employee Salary Report",
      type: "Payroll",
      period: "June 2024",
      generatedDate: "2024-07-01",
      status: "completed",
    },
    {
      id: "3",
      name: "Inventory Status Report",
      type: "Inventory",
      period: "June 2024",
      generatedDate: "2024-07-01",
      status: "completed",
    },
    {
      id: "4",
      name: "Financial Summary",
      type: "Financial",
      period: "Q2 2024",
      generatedDate: "2024-07-01",
      status: "pending",
    },
  ];

  const revenueData = [
    { month: "Jan", revenue: 65000, profit: 25000 },
    { month: "Feb", revenue: 72000, profit: 28000 },
    { month: "Mar", revenue: 68000, profit: 26000 },
    { month: "Apr", revenue: 78000, profit: 32000 },
    { month: "May", revenue: 85000, profit: 35000 },
    { month: "Jun", revenue: 89500, profit: 38000 },
  ];

  const productionData = [
    { product: "Coir Mats", production: 450, target: 500 },
    { product: "Coir Ropes", production: 320, target: 350 },
    { product: "Coir Brushes", production: 280, target: 300 },
    { product: "Coir Pads", production: 180, target: 200 },
    { product: "Coir Fiber", production: 520, target: 600 },
  ];

  const columns: ColumnsType<ReportData> = [
    {
      title: "Report Name",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
            <FileTextOutlined className="text-primary-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900">{text}</div>
            <div className="text-sm text-gray-500">{record.type}</div>
          </div>
        </div>
      ),
    },
    {
      title: "Period",
      dataIndex: "period",
      key: "period",
    },
    {
      title: "Generated Date",
      dataIndex: "generatedDate",
      key: "generatedDate",
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: "completed" | "pending" | "failed") => {
        const colors = {
          completed: "green",
          pending: "orange",
          failed: "red",
        };
        const colorClass = colors[status];
        return (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium bg-${colorClass}-100 text-${colorClass}-800`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
      },
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small">
          <Button
            type="text"
            icon={<DownloadOutlined />}
            className="text-blue-600 hover:text-blue-700"
            disabled={record.status !== "completed"}
          >
            Download
          </Button>
        </Space>
      ),
    },
  ];

  const handleGenerateReport = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Add logic to generate report
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Title level={2} className="!mb-2">
            Reports & Analytics
          </Title>
          <p className="text-gray-600">
            Generate and view comprehensive factory reports
          </p>
        </div>
        <Space>
          <Select
            value={selectedPeriod}
            onChange={setSelectedPeriod}
            className="w-32"
          >
            <Option value="daily">Daily</Option>
            <Option value="weekly">Weekly</Option>
            <Option value="monthly">Monthly</Option>
            <Option value="quarterly">Quarterly</Option>
            <Option value="yearly">Yearly</Option>
          </Select>
          <RangePicker />
          <Button
            type="primary"
            icon={<FileTextOutlined />}
            onClick={handleGenerateReport}
            loading={loading}
            className="shadow-sm"
          >
            Generate Report
          </Button>
        </Space>
      </div>

      {/* Key Metrics */}
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Total Revenue"
              value={89500}
              prefix={<DollarOutlined className="text-green-600" />}
              suffix="USD"
              valueStyle={{ color: "#22c55e" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Products Sold"
              value={1750}
              prefix={<ShoppingOutlined className="text-blue-600" />}
              suffix="units"
              valueStyle={{ color: "#0ea5e9" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Active Employees"
              value={48}
              prefix={<TeamOutlined className="text-purple-600" />}
              valueStyle={{ color: "#8b5cf6" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="shadow-sm">
            <Statistic
              title="Production Efficiency"
              value={87.5}
              prefix={<TrophyOutlined className="text-orange-600" />}
              suffix="%"
              valueStyle={{ color: "#f59e0b" }}
            />
          </Card>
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

      {/* Reports Table */}
      <Card
        title={
          <div className="flex items-center space-x-2">
            <BarChartOutlined className="text-primary-600" />
            <span>Generated Reports</span>
          </div>
        }
        className="shadow-sm"
      >
        <Table
          columns={columns}
          dataSource={reportsData}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
          }}
        />
      </Card>
    </div>
  );
};

export default Reports;
