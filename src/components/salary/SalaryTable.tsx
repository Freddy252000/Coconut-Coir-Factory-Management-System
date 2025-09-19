import React, { useState } from "react";
import {
  Table,
  Button,
  Space,
  Tag,
  Avatar,
  Tooltip,
  Input,
  Select,
  Row,
  Col,
  Card,
  DatePicker,
} from "antd";
import {
  EyeOutlined,
  DollarOutlined,
  UserOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import type { SalaryRecord } from "../../types";
import { format } from "date-fns";
import dayjs from "dayjs";

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

interface SalaryTableProps {
  salaryRecords: SalaryRecord[];
  loading?: boolean;
  onView: (record: SalaryRecord) => void;
  onProcessPayment: (id: string) => void;
  onGeneratePayroll: () => void;
}

const SalaryTable: React.FC<SalaryTableProps> = ({
  salaryRecords,
  loading = false,
  onView,
  onProcessPayment,
  onGeneratePayroll,
}) => {
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [dateRange, setDateRange] = useState<
    [dayjs.Dayjs | null, dayjs.Dayjs | null] | null
  >(null);

  const getStatusColor = (status: string) => {
    const colors = {
      pending: "orange",
      paid: "green",
      cancelled: "red",
    };
    return colors[status as keyof typeof colors] || "default";
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      pending: <ClockCircleOutlined />,
      paid: <CheckCircleOutlined />,
      cancelled: <CloseCircleOutlined />,
    };
    return icons[status as keyof typeof icons];
  };

  const columns: ColumnsType<SalaryRecord> = [
    {
      title: "Employee",
      key: "employee",
      render: (_, record) => (
        <div className="flex items-center space-x-3">
          <Avatar
            size={40}
            src={record.employee.avatar}
            icon={<UserOutlined />}
            className="bg-primary-100 text-primary-600"
          />
          <div>
            <div className="font-medium text-gray-900">
              {record.employee.name}
            </div>
            <div className="text-sm text-gray-500">
              ID: {record.employee.employeeId}
            </div>
          </div>
        </div>
      ),
      sorter: (a, b) => a.employee.name.localeCompare(b.employee.name),
    },
    {
      title: "Period",
      key: "period",
      render: (_, record) => (
        <div className="space-y-1">
          <div className="font-medium text-gray-900">
            {record.month} {record.year}
          </div>
          <div className="text-sm text-gray-500">
            {record.employee.department}
          </div>
        </div>
      ),
      sorter: (a, b) => {
        const dateA = new Date(
          a.year,
          new Date(Date.parse(a.month + " 1, 2000")).getMonth()
        );
        const dateB = new Date(
          b.year,
          new Date(Date.parse(b.month + " 1, 2000")).getMonth()
        );
        return dateA.getTime() - dateB.getTime();
      },
    },
    {
      title: "Basic Salary",
      dataIndex: "basicSalary",
      key: "basicSalary",
      render: (amount) => (
        <span className="font-medium text-gray-900">
          ${amount.toLocaleString()}
        </span>
      ),
      sorter: (a, b) => a.basicSalary - b.basicSalary,
    },
    {
      title: "Allowances",
      dataIndex: "allowances",
      key: "allowances",
      render: (amount) => (
        <span className="text-green-600 font-medium">
          +${amount.toLocaleString()}
        </span>
      ),
      sorter: (a, b) => a.allowances - b.allowances,
    },
    {
      title: "Deductions",
      dataIndex: "deductions",
      key: "deductions",
      render: (amount) => (
        <span className="text-red-600 font-medium">
          -${amount.toLocaleString()}
        </span>
      ),
      sorter: (a, b) => a.deductions - b.deductions,
    },
    {
      title: "Net Salary",
      dataIndex: "netSalary",
      key: "netSalary",
      render: (amount) => (
        <span className="font-bold text-lg text-primary-600">
          ${amount.toLocaleString()}
        </span>
      ),
      sorter: (a, b) => a.netSalary - b.netSalary,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag
          color={getStatusColor(status)}
          icon={getStatusIcon(status)}
          className="capitalize"
        >
          {status}
        </Tag>
      ),
      filters: [
        { text: "Pending", value: "pending" },
        { text: "Paid", value: "paid" },
        { text: "Cancelled", value: "cancelled" },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "Paid Date",
      dataIndex: "paidDate",
      key: "paidDate",
      render: (date) => (
        <div className="flex items-center space-x-2">
          <CalendarOutlined className="text-gray-400" />
          <span className="text-sm text-gray-600">
            {date ? format(new Date(date), "MMM dd, yyyy") : "Not paid"}
          </span>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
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
          {record.status === "pending" && (
            <Tooltip title="Process Payment">
              <Button
                type="text"
                icon={<DollarOutlined />}
                onClick={() => onProcessPayment(record.id)}
                className="text-green-600 hover:text-green-700 hover:bg-green-50"
              />
            </Tooltip>
          )}
        </Space>
      ),
    },
  ];

  const filteredRecords = salaryRecords.filter((record) => {
    const matchesSearch =
      record.employee.name.toLowerCase().includes(searchText.toLowerCase()) ||
      record.employee.employeeId
        .toLowerCase()
        .includes(searchText.toLowerCase());
    const matchesStatus = !statusFilter || record.status === statusFilter;

    let matchesDate = true;
    if (dateRange && dateRange[0] && dateRange[1]) {
      const recordDate = new Date(
        record.year,
        new Date(Date.parse(record.month + " 1, 2000")).getMonth()
      );
      const startDate = dateRange[0].toDate();
      const endDate = dateRange[1].toDate();
      matchesDate = recordDate >= startDate && recordDate <= endDate;
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  return (
    <Card className="shadow-sm">
      <div className="mb-6">
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={6}>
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
              placeholder="Status"
              allowClear
              value={statusFilter}
              onChange={setStatusFilter}
              className="w-full"
            >
              <Option value="pending">Pending</Option>
              <Option value="paid">Paid</Option>
              <Option value="cancelled">Cancelled</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={6}>
            <RangePicker
              placeholder={["Start Date", "End Date"]}
              value={dateRange}
              onChange={setDateRange}
              className="w-full"
              picker="month"
            />
          </Col>
          <Col xs={24} sm={12} md={8} className="text-right">
            <Button
              type="primary"
              icon={<DollarOutlined />}
              onClick={onGeneratePayroll}
              className="shadow-sm"
            >
              Generate Payroll
            </Button>
          </Col>
        </Row>
      </div>

      <Table
        columns={columns}
        dataSource={filteredRecords}
        rowKey="id"
        loading={loading}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} salary records`,
        }}
        className="shadow-sm"
        summary={(pageData) => {
          const totalNet = pageData.reduce(
            (sum, record) => sum + record.netSalary,
            0
          );
          const totalBasic = pageData.reduce(
            (sum, record) => sum + record.basicSalary,
            0
          );
          const totalAllowances = pageData.reduce(
            (sum, record) => sum + record.allowances,
            0
          );
          const totalDeductions = pageData.reduce(
            (sum, record) => sum + record.deductions,
            0
          );

          return (
            <Table.Summary.Row className="bg-gray-50">
              <Table.Summary.Cell index={0} colSpan={2}>
                <span className="font-semibold">
                  Total ({pageData.length} records)
                </span>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={2}>
                <span className="font-semibold">
                  ${totalBasic.toLocaleString()}
                </span>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={3}>
                <span className="font-semibold text-green-600">
                  +${totalAllowances.toLocaleString()}
                </span>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={4}>
                <span className="font-semibold text-red-600">
                  -${totalDeductions.toLocaleString()}
                </span>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={5}>
                <span className="font-bold text-lg text-primary-600">
                  ${totalNet.toLocaleString()}
                </span>
              </Table.Summary.Cell>
              <Table.Summary.Cell index={6} colSpan={3} />
            </Table.Summary.Row>
          );
        }}
      />
    </Card>
  );
};

export default SalaryTable;
