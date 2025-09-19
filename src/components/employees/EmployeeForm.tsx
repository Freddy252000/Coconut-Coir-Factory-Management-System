import React from "react";
import {
  Form,
  Input,
  InputNumber,
  Select,
  DatePicker,
  Button,
  Row,
  Col,
  Card,
  Switch,
  Upload,
  message,
} from "antd";
import { UploadOutlined, SaveOutlined } from "@ant-design/icons";
import type { Employee } from "../../types";
import dayjs from "dayjs";

const { Option } = Select;
const { TextArea } = Input;

interface EmployeeFormProps {
  employee?: Employee;
  onSubmit: (values: any) => void;
  onCancel: () => void;
  loading?: boolean;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({
  employee,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [form] = Form.useForm();

  const departments = [
    "Production",
    "Quality Control",
    "Administration",
    "Sales",
    "HR",
    "Finance",
    "Maintenance",
    "Security",
  ];

  const positions = {
    Production: ["Production Manager", "Supervisor", "Operator", "Helper"],
    "Quality Control": ["QC Manager", "QC Inspector", "QC Analyst"],
    Administration: ["Admin Manager", "Admin Assistant", "Clerk"],
    Sales: ["Sales Manager", "Sales Executive", "Sales Representative"],
    HR: ["HR Manager", "HR Executive", "Recruiter"],
    Finance: ["Finance Manager", "Accountant", "Finance Assistant"],
    Maintenance: ["Maintenance Manager", "Technician", "Helper"],
    Security: ["Security Manager", "Security Guard"],
  };

  const [selectedDepartment, setSelectedDepartment] = React.useState(
    employee?.department || ""
  );

  const handleDepartmentChange = (value: string) => {
    setSelectedDepartment(value);
    form.setFieldsValue({ position: undefined });
  };

  const handleSubmit = (values: any) => {
    const formData = {
      ...values,
      status: values.status ? "active" : "inactive",
      joinDate: values.joinDate.toDate(),
    };
    onSubmit(formData);
  };

  const uploadProps = {
    name: "file",
    multiple: false,
    beforeUpload: (file: File) => {
      const isJpgOrPng =
        file.type === "image/jpeg" || file.type === "image/png";
      if (!isJpgOrPng) {
        message.error("You can only upload JPG/PNG file!");
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        message.error("Image must smaller than 2MB!");
      }
      return isJpgOrPng && isLt2M;
    },
  };

  return (
    <Card className="shadow-sm">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={
          employee
            ? {
                ...employee,
                status: employee.status === "active",
                joinDate: dayjs(employee.joinDate),
              }
            : {
                status: true,
              }
        }
      >
        <Row gutter={24}>
          <Col xs={24} md={12}>
            <Form.Item
              name="name"
              label="Full Name"
              rules={[
                { required: true, message: "Please enter full name" },
                { min: 2, message: "Name must be at least 2 characters" },
              ]}
            >
              <Input placeholder="Enter full name" className="rounded-lg" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="employeeId"
              label="Employee ID"
              rules={[
                { required: true, message: "Please enter employee ID" },
                {
                  pattern: /^[A-Z0-9]+$/,
                  message:
                    "Employee ID must contain only uppercase letters and numbers",
                },
              ]}
            >
              <Input
                placeholder="e.g., EMP001"
                className="rounded-lg"
                style={{ textTransform: "uppercase" }}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col xs={24} md={12}>
            <Form.Item
              name="email"
              label="Email Address"
              rules={[
                { required: true, message: "Please enter email address" },
                {
                  type: "email",
                  message: "Please enter a valid email address",
                },
              ]}
            >
              <Input placeholder="Enter email address" className="rounded-lg" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="phone"
              label="Phone Number"
              rules={[
                { required: true, message: "Please enter phone number" },
                {
                  pattern: /^[\+]?[1-9][\d]{0,15}$/,
                  message: "Please enter a valid phone number",
                },
              ]}
            >
              <Input placeholder="Enter phone number" className="rounded-lg" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col xs={24} md={12}>
            <Form.Item
              name="department"
              label="Department"
              rules={[{ required: true, message: "Please select department" }]}
            >
              <Select
                placeholder="Select department"
                className="rounded-lg"
                onChange={handleDepartmentChange}
              >
                {departments.map((dept) => (
                  <Option key={dept} value={dept}>
                    {dept}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="position"
              label="Position"
              rules={[{ required: true, message: "Please select position" }]}
            >
              <Select
                placeholder="Select position"
                className="rounded-lg"
                disabled={!selectedDepartment}
              >
                {selectedDepartment &&
                  positions[selectedDepartment as keyof typeof positions]?.map(
                    (pos) => (
                      <Option key={pos} value={pos}>
                        {pos}
                      </Option>
                    )
                  )}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col xs={24} md={8}>
            <Form.Item
              name="salary"
              label="Monthly Salary ($)"
              rules={[
                { required: true, message: "Please enter salary" },
                { type: "number", min: 0, message: "Salary must be positive" },
              ]}
            >
              <InputNumber
                placeholder="0"
                className="w-full rounded-lg"
                min={0}
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item
              name="joinDate"
              label="Join Date"
              rules={[{ required: true, message: "Please select join date" }]}
            >
              <DatePicker
                placeholder="Select join date"
                className="w-full rounded-lg"
                format="YYYY-MM-DD"
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item name="status" label="Status" valuePropName="checked">
              <Switch
                checkedChildren="Active"
                unCheckedChildren="Inactive"
                className="bg-gray-300"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col xs={24}>
            <Form.Item
              name="address"
              label="Address"
              rules={[
                { required: true, message: "Please enter address" },
                { min: 10, message: "Address must be at least 10 characters" },
              ]}
            >
              <TextArea
                rows={3}
                placeholder="Enter complete address"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col xs={24} md={12}>
            <Form.Item name="avatar" label="Profile Picture">
              <Upload {...uploadProps} listType="picture">
                <Button icon={<UploadOutlined />}>Upload Photo</Button>
              </Upload>
            </Form.Item>
          </Col>
        </Row>

        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
          <Button onClick={onCancel} className="px-6">
            Cancel
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            icon={<SaveOutlined />}
            className="px-6"
          >
            {employee ? "Update Employee" : "Create Employee"}
          </Button>
        </div>
      </Form>
    </Card>
  );
};

export default EmployeeForm;
