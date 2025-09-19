import React from 'react';
import { Modal, Descriptions, Tag, Image, Row, Col, Statistic } from 'antd';
import {
  ShoppingOutlined,
  DollarOutlined,
  InboxOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import type { Product } from '../../types';
import { format } from 'date-fns';

interface ProductModalProps {
  product: Product | null;
  visible: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  visible,
  onClose,
}) => {
  if (!product) return null;

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'green' : 'red';
  };

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { color: 'red', text: 'Out of Stock' };
    if (stock < 10) return { color: 'orange', text: 'Low Stock' };
    return { color: 'green', text: 'In Stock' };
  };

  const stockStatus = getStockStatus(product.stock);

  return (
    <Modal
      title={
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <ShoppingOutlined className="text-primary-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-0">
              Product Details
            </h3>
            <p className="text-sm text-gray-500 mb-0">
              View complete product information
            </p>
          </div>
        </div>
      }
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
      className="product-modal"
    >
      <div className="space-y-6">
        {/* Product Image and Basic Info */}
        <Row gutter={24}>
          <Col xs={24} md={8}>
            <div className="text-center">
              <Image
                src={product.image || 'https://via.placeholder.com/200x200?text=No+Image'}
                alt={product.name}
                className="rounded-lg shadow-sm"
                width={200}
                height={200}
                style={{ objectFit: 'cover' }}
              />
            </div>
          </Col>
          <Col xs={24} md={16}>
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h2>
                <Tag color="blue" className="mb-3">
                  {product.category}
                </Tag>
                <Tag color={getStatusColor(product.status)} className="mb-3">
                  {product.status.toUpperCase()}
                </Tag>
              </div>
              
              <Row gutter={16}>
                <Col span={8}>
                  <Statistic
                    title="Price"
                    value={product.price}
                    prefix={<DollarOutlined />}
                    precision={2}
                    valueStyle={{ color: '#0ea5e9' }}
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title="Stock"
                    value={product.stock}
                    suffix={product.unit}
                    prefix={<InboxOutlined />}
                    valueStyle={{ 
                      color: stockStatus.color === 'red' ? '#ef4444' : 
                             stockStatus.color === 'orange' ? '#f59e0b' : '#22c55e' 
                    }}
                  />
                </Col>
                <Col span={8}>
                  <div className="text-center">
                    <div className="text-sm text-gray-500 mb-1">Stock Status</div>
                    <Tag color={stockStatus.color} className="text-sm">
                      {stockStatus.text}
                    </Tag>
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>

        {/* Product Description */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
          <p className="text-gray-700 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Additional Details */}
        <Descriptions
          title="Additional Information"
          bordered
          column={2}
          size="small"
        >
          <Descriptions.Item label="Product ID" span={1}>
            <code className="bg-gray-100 px-2 py-1 rounded text-sm">
              {product.id}
            </code>
          </Descriptions.Item>
          <Descriptions.Item label="Unit" span={1}>
            {product.unit}
          </Descriptions.Item>
          <Descriptions.Item label="Created Date" span={1}>
            <div className="flex items-center space-x-2">
              <CalendarOutlined className="text-gray-400" />
              <span>{format(new Date(product.createdAt), 'MMM dd, yyyy')}</span>
            </div>
          </Descriptions.Item>
          <Descriptions.Item label="Last Updated" span={1}>
            <div className="flex items-center space-x-2">
              <CalendarOutlined className="text-gray-400" />
              <span>{format(new Date(product.updatedAt), 'MMM dd, yyyy')}</span>
            </div>
          </Descriptions.Item>
        </Descriptions>
      </div>
    </Modal>
  );
};

export default ProductModal;
