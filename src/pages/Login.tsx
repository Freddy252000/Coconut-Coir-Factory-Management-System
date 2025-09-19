import React, { useState } from "react";
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  Checkbox,
  Divider,
  message,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const { Title, Text } = Typography;

interface LoginForm {
  username: string;
  password: string;
  remember: boolean;
}

const Login: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [shouldNavigate, setShouldNavigate] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  // Redirect if already authenticated or after successful login
  React.useEffect(() => {
    if (isAuthenticated && shouldNavigate) {
      navigate("/");
      setShouldNavigate(false);
    } else if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, shouldNavigate, navigate]);

  const handleLogin = async (values: LoginForm) => {
    setLoading(true);

    // Mock authentication - username: Admin, password: 1234
    setTimeout(() => {
      if (values.username === "Admin" && values.password === "1234") {
        const userData = {
          username: "Admin",
          name: "John Smith",
          role: "Factory Manager",
          avatar:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        };

        login(userData); // Use the login function from AuthContext
        message.success("Login successful!");
        setShouldNavigate(true); // Trigger navigation after state update
      } else {
        message.error("Invalid username or password");
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-2xl font-bold text-white">CF</span>
          </div>
          <Title level={2} className="!mb-2">
            Welcome Back
          </Title>
          <Text className="text-gray-600">
            Sign in to Coconut Coir Factory Management
          </Text>
        </div>

        {/* Login Card */}
        <Card className="shadow-xl border-0 rounded-2xl">
          <Form
            name="login"
            onFinish={handleLogin}
            layout="vertical"
            size="large"
            className="space-y-4"
          >
            <Form.Item
              name="username"
              rules={[
                { required: true, message: "Please enter your username" },
              ]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="Username"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "Please enter your password" },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                placeholder="Password"
                className="rounded-lg"
                iconRender={(visible) =>
                  visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
                }
              />
            </Form.Item>

            <div className="flex items-center justify-between">
              <Form.Item
                name="remember"
                valuePropName="checked"
                className="!mb-0"
              >
                <Checkbox>Remember me</Checkbox>
              </Form.Item>
              <Link
                to="/forgot-password"
                className="text-primary-600 hover:text-primary-700 text-sm"
              >
                Forgot password?
              </Link>
            </div>

            <Form.Item className="!mb-0">
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="w-full h-12 rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 border-0 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Sign In
              </Button>
            </Form.Item>
          </Form>

          <Divider className="my-6">
            <Text className="text-gray-400 text-sm">or</Text>
          </Divider>

          <div className="text-center">
            <Text className="text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Sign up
              </Link>
            </Text>
          </div>
        </Card>

        {/* Demo Credentials */}
        <Card className="mt-4 bg-blue-50 border-blue-200">
          <div className="text-center">
            <Text className="text-blue-800 font-medium block mb-2">
              Demo Credentials
            </Text>
            <Text className="text-blue-700 text-sm block">
              Username: <strong>Admin</strong>
            </Text>
            <Text className="text-blue-700 text-sm">
              Password: <strong>1234</strong>
            </Text>
          </div>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8">
          <Text className="text-gray-500 text-sm">
            © 2024 Coconut Coir Factory Management System. All rights reserved.
          </Text>
        </div>
      </div>
    </div>
  );
};

export default Login;
