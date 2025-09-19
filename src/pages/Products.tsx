import React, { useState } from "react";
import { Typography, Modal, message, Button, Space } from "antd";
import { PlusOutlined, DownloadOutlined } from "@ant-design/icons";
import ProductTable from "../components/products/ProductTable";
import ProductForm from "../components/products/ProductForm";
import ProductModal from "../components/products/ProductModal";
import type { Product } from "../types";

const { Title } = Typography;

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: "Premium Coir Mat",
      category: "Coir Mats",
      description:
        "High-quality coir mat made from natural coconut fiber. Perfect for entrance doors and outdoor use.",
      price: 25.99,
      stock: 150,
      unit: "pieces",
      status: "active",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop",
      createdAt: new Date("2024-01-15"),
      updatedAt: new Date("2024-06-01"),
    },
    {
      id: "2",
      name: "Natural Coir Rope",
      category: "Coir Ropes",
      description:
        "Strong and durable coir rope suitable for various applications including gardening and marine use.",
      price: 12.5,
      stock: 8,
      unit: "meters",
      status: "active",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop",
      createdAt: new Date("2024-02-10"),
      updatedAt: new Date("2024-05-20"),
    },
    {
      id: "3",
      name: "Coir Scrub Brush",
      category: "Coir Brushes",
      description:
        "Eco-friendly scrub brush made from coconut coir fiber. Excellent for cleaning and scrubbing.",
      price: 8.75,
      stock: 0,
      unit: "pieces",
      status: "active",
      image:
        "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=200&h=200&fit=crop",
      createdAt: new Date("2024-03-05"),
      updatedAt: new Date("2024-05-15"),
    },
    {
      id: "4",
      name: "Coir Garden Pad",
      category: "Coir Pads",
      description:
        "Biodegradable coir pad perfect for plant protection and garden mulching.",
      price: 15.0,
      stock: 75,
      unit: "pieces",
      status: "active",
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&h=200&fit=crop",
      createdAt: new Date("2024-01-20"),
      updatedAt: new Date("2024-04-10"),
    },
    {
      id: "5",
      name: "Raw Coir Fiber",
      category: "Coir Fiber",
      description:
        "Unprocessed coir fiber suitable for manufacturing various coir products.",
      price: 5.25,
      stock: 200,
      unit: "kg",
      status: "inactive",
      image:
        "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deaa?w=200&h=200&fit=crop",
      createdAt: new Date("2024-02-28"),
      updatedAt: new Date("2024-03-15"),
    },
  ]);

  const [isFormModalVisible, setIsFormModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAdd = () => {
    setEditingProduct(null);
    setIsFormModalVisible(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsFormModalVisible(true);
  };

  const handleView = (product: Product) => {
    setSelectedProduct(product);
    setIsViewModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
    message.success("Product deleted successfully");
  };

  const handleFormSubmit = (values: any) => {
    setLoading(true);

    setTimeout(() => {
      if (editingProduct) {
        // Update existing product
        setProducts(
          products.map((p) =>
            p.id === editingProduct.id
              ? { ...editingProduct, ...values, updatedAt: new Date() }
              : p
          )
        );
        message.success("Product updated successfully");
      } else {
        // Add new product
        const newProduct: Product = {
          id: Date.now().toString(),
          ...values,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        setProducts([...products, newProduct]);
        message.success("Product created successfully");
      }

      setLoading(false);
      setIsFormModalVisible(false);
      setEditingProduct(null);
    }, 1000);
  };

  const handleFormCancel = () => {
    setIsFormModalVisible(false);
    setEditingProduct(null);
  };

  const handleExport = () => {
    message.info("Export functionality will be implemented");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Title level={2} className="!mb-2">
            Product Management
          </Title>
          <p className="text-gray-600">
            Manage your coir factory products inventory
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
            icon={<PlusOutlined />}
            onClick={handleAdd}
            className="shadow-sm"
          >
            Add Product
          </Button>
        </Space>
      </div>

      <ProductTable
        products={products}
        loading={false}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onView={handleView}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <Modal
        title={editingProduct ? "Edit Product" : "Add New Product"}
        open={isFormModalVisible}
        onCancel={handleFormCancel}
        footer={null}
        width={800}
        destroyOnClose
      >
        <ProductForm
          product={editingProduct || undefined}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          loading={loading}
        />
      </Modal>

      {/* View Modal */}
      <ProductModal
        product={selectedProduct}
        visible={isViewModalVisible}
        onClose={() => setIsViewModalVisible(false)}
      />
    </div>
  );
};

export default Products;
