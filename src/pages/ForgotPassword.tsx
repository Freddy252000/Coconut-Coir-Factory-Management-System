import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, Result, message } from 'antd';
import { MailOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

const { Title, Text } = Typography;

interface ForgotPasswordForm {
  email: string;
}

const ForgotPassword: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = async (values: ForgotPasswordForm) => {
    setLoading(true);
    setEmail(values.email);
    
    // Mock password reset
    setTimeout(() => {
      setEmailSent(true);
      setLoading(false);
      message.success('Password reset instructions sent to your email');
    }, 1500);
  };

  if (emailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card className="shadow-xl border-0 rounded-2xl text-center">
            <Result
              status="success"
              title="Check Your Email"
              subTitle={
                <div className="space-y-2">
                  <Text className="text-gray-600 block">
                    We've sent password reset instructions to:
                  </Text>
                  <Text className="text-primary-600 font-medium block">
                    {email}
                  </Text>
                  <Text className="text-gray-500 text-sm block mt-4">
                    If you don't see the email, check your spam folder or try again.
                  </Text>
                </div>
              }
              extra={[
                <Button
                  key="back"
                  type="primary"
                  icon={<ArrowLeftOutlined />}
                  className="rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 border-0"
                >
                  <Link to="/login">Back to Login</Link>
                </Button>,
                <Button
                  key="resend"
                  className="rounded-lg"
                  onClick={() => {
                    setEmailSent(false);
                    message.info('You can resend the email now');
                  }}
                >
                  Resend Email
                </Button>
              ]}
            />
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-2xl font-bold text-white">CF</span>
          </div>
          <Title level={2} className="!mb-2">Forgot Password?</Title>
          <Text className="text-gray-600">
            Enter your email address and we'll send you instructions to reset your password.
          </Text>
        </div>

        {/* Forgot Password Card */}
        <Card className="shadow-xl border-0 rounded-2xl">
          <Form
            name="forgotPassword"
            onFinish={handleSubmit}
            layout="vertical"
            size="large"
            className="space-y-4"
          >
            <Form.Item
              label="Email Address"
              name="email"
              rules={[
                { required: true, message: 'Please enter your email address' },
                { type: 'email', message: 'Please enter a valid email address' }
              ]}
            >
              <Input
                prefix={<MailOutlined className="text-gray-400" />}
                placeholder="Enter your email address"
                className="rounded-lg"
              />
            </Form.Item>

            <Form.Item className="!mb-0">
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="w-full h-12 rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 border-0 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Send Reset Instructions
              </Button>
            </Form.Item>
          </Form>

          <div className="text-center mt-6">
            <Link 
              to="/login" 
              className="text-primary-600 hover:text-primary-700 font-medium inline-flex items-center"
            >
              <ArrowLeftOutlined className="mr-2" />
              Back to Login
            </Link>
          </div>
        </Card>

        {/* Help Text */}
        <Card className="mt-4 bg-gray-50 border-gray-200">
          <div className="text-center">
            <Text className="text-gray-700 font-medium block mb-2">Need Help?</Text>
            <Text className="text-gray-600 text-sm block mb-2">
              If you're having trouble accessing your account, contact your system administrator.
            </Text>
            <Text className="text-gray-500 text-xs">
              For security reasons, we cannot provide account information over email.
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

export default ForgotPassword;
