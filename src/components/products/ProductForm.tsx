import React from 'react';
import {
  Form,
  Input,
  InputNumber,
  Select,
  Upload,
  Button,
  Row,
  Col,
  Card,
  Switch,
  message,
} from 'antd';
import { UploadOutlined, SaveOutlined } from '@ant-design/icons';
import type { Product } from '../../types';

const { Option } = Select;
const { TextArea } = Input;

interface ProductFormProps {
  product?: Product;
  onSubmit: (values: any) => void;
  onCancel: () => void;
  loading?: boolean;
}

const ProductForm: React.FC<ProductFormProps> = ({
  product,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [form] = Form.useForm();

  const categories = [
    'Coir Mats',
    'Coir Ropes',
    'Coir Brushes',
    'Coir Pads',
    'Coir Fiber',
    'Coir Yarn',
    'Coir Pith',
    'Other',
  ];

  const units = [
    'pieces',
    'kg',
    'meters',
    'rolls',
    'bundles',
    'bags',
  ];

  const handleSubmit = (values: any) => {
    const formData = {
      ...values,
      status: values.status ? 'active' : 'inactive',
    };
    onSubmit(formData);
  };

  const uploadProps = {
    name: 'file',
    multiple: false,
    beforeUpload: (file: File) => {
      const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
      if (!isJpgOrPng) {
        message.error('You can only upload JPG/PNG file!');
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        message.error('Image must smaller than 2MB!');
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
          product
            ? {
                ...product,
                status: product.status === 'active',
              }
            : {
                status: true,
                unit: 'pieces',
              }
        }
      >
        <Row gutter={24}>
          <Col xs={24} md={12}>
            <Form.Item
              name="name"
              label="Product Name"
              rules={[
                { required: true, message: 'Please enter product name' },
                { min: 2, message: 'Name must be at least 2 characters' },
              ]}
            >
              <Input
                placeholder="Enter product name"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="category"
              label="Category"
              rules={[{ required: true, message: 'Please select category' }]}
            >
              <Select
                placeholder="Select category"
                className="rounded-lg"
              >
                {categories.map((category) => (
                  <Option key={category} value={category}>
                    {category}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col xs={24} md={8}>
            <Form.Item
              name="price"
              label="Price ($)"
              rules={[
                { required: true, message: 'Please enter price' },
                { type: 'number', min: 0, message: 'Price must be positive' },
              ]}
            >
              <InputNumber
                placeholder="0.00"
                className="w-full rounded-lg"
                precision={2}
                min={0}
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item
              name="stock"
              label="Stock Quantity"
              rules={[
                { required: true, message: 'Please enter stock quantity' },
                { type: 'number', min: 0, message: 'Stock must be positive' },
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
              name="unit"
              label="Unit"
              rules={[{ required: true, message: 'Please select unit' }]}
            >
              <Select
                placeholder="Select unit"
                className="rounded-lg"
              >
                {units.map((unit) => (
                  <Option key={unit} value={unit}>
                    {unit}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col xs={24}>
            <Form.Item
              name="description"
              label="Description"
              rules={[
                { required: true, message: 'Please enter description' },
                { min: 10, message: 'Description must be at least 10 characters' },
              ]}
            >
              <TextArea
                rows={4}
                placeholder="Enter product description"
                className="rounded-lg"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={24}>
          <Col xs={24} md={12}>
            <Form.Item
              name="image"
              label="Product Image"
            >
              <Upload {...uploadProps} listType="picture">
                <Button icon={<UploadOutlined />}>
                  Upload Image
                </Button>
              </Upload>
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              name="status"
              label="Status"
              valuePropName="checked"
            >
              <Switch
                checkedChildren="Active"
                unCheckedChildren="Inactive"
                className="bg-gray-300"
              />
            </Form.Item>
          </Col>
        </Row>

        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
          <Button
            onClick={onCancel}
            className="px-6"
          >
            Cancel
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            icon={<SaveOutlined />}
            className="px-6"
          >
            {product ? 'Update Product' : 'Create Product'}
          </Button>
        </div>
      </Form>
    </Card>
  );
};

export default ProductForm;
