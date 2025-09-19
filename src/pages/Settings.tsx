import React, { useState } from "react";
import {
  Typography,
  Card,
  Row,
  Col,
  Form,
  Input,
  Button,
  Switch,
  Select,
  Divider,
  Avatar,
  Upload,
  message,
  Tabs,
  Space,
} from "antd";
import {
  UserOutlined,
  SettingOutlined,
  BellOutlined,
  UploadOutlined,
  SaveOutlined,
  LockOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;
const { Option } = Select;
const { TabPane } = Tabs;

const Settings: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [passwordForm] = Form.useForm();

  const handleProfileUpdate = (_values: any) => {
    setLoading(true);
    setTimeout(() => {
      message.success("Profile updated successfully");
      setLoading(false);
    }, 1000);
  };

  const handlePasswordChange = (_values: any) => {
    setLoading(true);
    setTimeout(() => {
      message.success("Password changed successfully");
      passwordForm.resetFields();
      setLoading(false);
    }, 1000);
  };

  const handleNotificationChange = (checked: boolean, type: string) => {
    message.success(
      `${type} notifications ${checked ? "enabled" : "disabled"}`
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <Title level={2} className="!mb-2">
          Settings
        </Title>
        <Text className="text-gray-600">
          Manage your account settings and preferences
        </Text>
      </div>

      <Tabs
        defaultActiveKey="profile"
        className="bg-white rounded-lg shadow-sm"
      >
        <TabPane
          tab={
            <span>
              <UserOutlined />
              Profile
            </span>
          }
          key="profile"
        >
          <div className="p-6">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={8}>
                <Card className="text-center">
                  <Avatar
                    size={120}
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face"
                    className="mb-4"
                  />
                  <Upload
                    showUploadList={false}
                    beforeUpload={() => {
                      message.success("Profile picture updated");
                      return false;
                    }}
                  >
                    <Button icon={<UploadOutlined />}>Change Photo</Button>
                  </Upload>
                </Card>
              </Col>
              <Col xs={24} lg={16}>
                <Card title="Personal Information">
                  <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleProfileUpdate}
                    initialValues={{
                      firstName: "John",
                      lastName: "Smith",
                      email: "john.smith@coirfactory.com",
                      phone: "+1-555-0101",
                      department: "Administration",
                      position: "Factory Manager",
                      timezone: "UTC-5",
                      language: "en",
                    }}
                  >
                    <Row gutter={16}>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          label="First Name"
                          name="firstName"
                          rules={[
                            {
                              required: true,
                              message: "Please enter first name",
                            },
                          ]}
                        >
                          <Input />
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          label="Last Name"
                          name="lastName"
                          rules={[
                            {
                              required: true,
                              message: "Please enter last name",
                            },
                          ]}
                        >
                          <Input />
                        </Form.Item>
                      </Col>
                    </Row>
                    <Row gutter={16}>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          label="Email"
                          name="email"
                          rules={[
                            { required: true, message: "Please enter email" },
                            {
                              type: "email",
                              message: "Please enter valid email",
                            },
                          ]}
                        >
                          <Input />
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item
                          label="Phone"
                          name="phone"
                          rules={[
                            {
                              required: true,
                              message: "Please enter phone number",
                            },
                          ]}
                        >
                          <Input />
                        </Form.Item>
                      </Col>
                    </Row>
                    <Row gutter={16}>
                      <Col xs={24} sm={12}>
                        <Form.Item label="Department" name="department">
                          <Select>
                            <Option value="Administration">
                              Administration
                            </Option>
                            <Option value="Production">Production</Option>
                            <Option value="Quality Control">
                              Quality Control
                            </Option>
                            <Option value="Sales">Sales</Option>
                            <Option value="HR">HR</Option>
                          </Select>
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item label="Position" name="position">
                          <Input />
                        </Form.Item>
                      </Col>
                    </Row>
                    <Row gutter={16}>
                      <Col xs={24} sm={12}>
                        <Form.Item label="Timezone" name="timezone">
                          <Select>
                            <Option value="UTC-5">UTC-5 (Eastern)</Option>
                            <Option value="UTC-6">UTC-6 (Central)</Option>
                            <Option value="UTC-7">UTC-7 (Mountain)</Option>
                            <Option value="UTC-8">UTC-8 (Pacific)</Option>
                          </Select>
                        </Form.Item>
                      </Col>
                      <Col xs={24} sm={12}>
                        <Form.Item label="Language" name="language">
                          <Select>
                            <Option value="en">English</Option>
                            <Option value="es">Spanish</Option>
                            <Option value="fr">French</Option>
                          </Select>
                        </Form.Item>
                      </Col>
                    </Row>
                    <Form.Item>
                      <Button
                        type="primary"
                        htmlType="submit"
                        loading={loading}
                        icon={<SaveOutlined />}
                      >
                        Update Profile
                      </Button>
                    </Form.Item>
                  </Form>
                </Card>
              </Col>
            </Row>
          </div>
        </TabPane>

        <TabPane
          tab={
            <span>
              <LockOutlined />
              Security
            </span>
          }
          key="security"
        >
          <div className="p-6">
            <Card title="Change Password">
              <Form
                form={passwordForm}
                layout="vertical"
                onFinish={handlePasswordChange}
              >
                <Form.Item
                  label="Current Password"
                  name="currentPassword"
                  rules={[
                    {
                      required: true,
                      message: "Please enter current password",
                    },
                  ]}
                >
                  <Input.Password />
                </Form.Item>
                <Form.Item
                  label="New Password"
                  name="newPassword"
                  rules={[
                    { required: true, message: "Please enter new password" },
                    {
                      min: 6,
                      message: "Password must be at least 6 characters",
                    },
                  ]}
                >
                  <Input.Password />
                </Form.Item>
                <Form.Item
                  label="Confirm New Password"
                  name="confirmPassword"
                  dependencies={["newPassword"]}
                  rules={[
                    { required: true, message: "Please confirm new password" },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue("newPassword") === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(
                          new Error("Passwords do not match")
                        );
                      },
                    }),
                  ]}
                >
                  <Input.Password />
                </Form.Item>
                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    icon={<SaveOutlined />}
                  >
                    Change Password
                  </Button>
                </Form.Item>
              </Form>
            </Card>
          </div>
        </TabPane>

        <TabPane
          tab={
            <span>
              <BellOutlined />
              Notifications
            </span>
          }
          key="notifications"
        >
          <div className="p-6">
            <Card title="Notification Preferences">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Text strong>Email Notifications</Text>
                    <br />
                    <Text type="secondary">
                      Receive notifications via email
                    </Text>
                  </div>
                  <Switch
                    defaultChecked
                    onChange={(checked) =>
                      handleNotificationChange(checked, "Email")
                    }
                  />
                </div>
                <Divider />
                <div className="flex items-center justify-between">
                  <div>
                    <Text strong>Production Alerts</Text>
                    <br />
                    <Text type="secondary">
                      Get notified about production issues
                    </Text>
                  </div>
                  <Switch
                    defaultChecked
                    onChange={(checked) =>
                      handleNotificationChange(checked, "Production")
                    }
                  />
                </div>
                <Divider />
                <div className="flex items-center justify-between">
                  <div>
                    <Text strong>Salary Reminders</Text>
                    <br />
                    <Text type="secondary">
                      Reminders for salary processing
                    </Text>
                  </div>
                  <Switch
                    defaultChecked
                    onChange={(checked) =>
                      handleNotificationChange(checked, "Salary")
                    }
                  />
                </div>
                <Divider />
                <div className="flex items-center justify-between">
                  <div>
                    <Text strong>System Updates</Text>
                    <br />
                    <Text type="secondary">
                      Notifications about system updates
                    </Text>
                  </div>
                  <Switch
                    onChange={(checked) =>
                      handleNotificationChange(checked, "System")
                    }
                  />
                </div>
              </div>
            </Card>
          </div>
        </TabPane>

        <TabPane
          tab={
            <span>
              <SettingOutlined />
              System
            </span>
          }
          key="system"
        >
          <div className="p-6">
            <Row gutter={[24, 24]}>
              <Col xs={24} lg={12}>
                <Card title="System Information">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <Text>Version:</Text>
                      <Text strong>v1.0.0</Text>
                    </div>
                    <div className="flex justify-between">
                      <Text>Last Updated:</Text>
                      <Text strong>2024-09-19</Text>
                    </div>
                    <div className="flex justify-between">
                      <Text>Database:</Text>
                      <Text strong>Connected</Text>
                    </div>
                    <div className="flex justify-between">
                      <Text>Storage Used:</Text>
                      <Text strong>2.4 GB</Text>
                    </div>
                  </div>
                </Card>
              </Col>
              <Col xs={24} lg={12}>
                <Card title="Backup & Maintenance">
                  <Space direction="vertical" className="w-full">
                    <Button block>Download Backup</Button>
                    <Button block>Clear Cache</Button>
                    <Button block>Export Data</Button>
                    <Button block type="primary">
                      Run System Check
                    </Button>
                  </Space>
                </Card>
              </Col>
            </Row>
          </div>
        </TabPane>
      </Tabs>
    </div>
  );
};

export default Settings;
