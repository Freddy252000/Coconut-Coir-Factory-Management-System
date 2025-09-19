import React, { useState } from "react";
import {
  Typography,
  Card,
  Table,
  Button,
  Space,
  Input,
  Select,
  Upload,
  Modal,
  Tag,
  Avatar,
  Row,
  Col,
  Statistic,
  message,
} from "antd";
import {
  FileTextOutlined,
  UploadOutlined,
  DownloadOutlined,
  EyeOutlined,
  DeleteOutlined,
  SearchOutlined,
  FolderOutlined,
  FilePdfOutlined,
  FileWordOutlined,
  FileExcelOutlined,
  FileImageOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

interface Document {
  id: string;
  name: string;
  type: string;
  category: string;
  size: string;
  uploadedBy: string;
  uploadedDate: string;
  lastModified: string;
  status: "active" | "archived";
  tags: string[];
}

const Documents: React.FC = () => {
  const [loading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [uploadModalVisible, setUploadModalVisible] = useState(false);

  const documents: Document[] = [
    {
      id: "1",
      name: "Production Manual 2024.pdf",
      type: "pdf",
      category: "Production",
      size: "2.4 MB",
      uploadedBy: "John Smith",
      uploadedDate: "2024-09-15",
      lastModified: "2024-09-15",
      status: "active",
      tags: ["manual", "production", "guidelines"],
    },
    {
      id: "2",
      name: "Employee Handbook.docx",
      type: "docx",
      category: "HR",
      size: "1.8 MB",
      uploadedBy: "Emily Davis",
      uploadedDate: "2024-09-10",
      lastModified: "2024-09-12",
      status: "active",
      tags: ["hr", "handbook", "policies"],
    },
    {
      id: "3",
      name: "Quality Standards.xlsx",
      type: "xlsx",
      category: "Quality Control",
      size: "856 KB",
      uploadedBy: "Sarah Wilson",
      uploadedDate: "2024-09-08",
      lastModified: "2024-09-08",
      status: "active",
      tags: ["quality", "standards", "checklist"],
    },
    {
      id: "4",
      name: "Factory Layout.png",
      type: "png",
      category: "Planning",
      size: "3.2 MB",
      uploadedBy: "Michael Johnson",
      uploadedDate: "2024-09-05",
      lastModified: "2024-09-05",
      status: "active",
      tags: ["layout", "planning", "blueprint"],
    },
    {
      id: "5",
      name: "Safety Protocols.pdf",
      type: "pdf",
      category: "Safety",
      size: "1.2 MB",
      uploadedBy: "John Smith",
      uploadedDate: "2024-09-01",
      lastModified: "2024-09-03",
      status: "active",
      tags: ["safety", "protocols", "emergency"],
    },
  ];

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case "pdf":
        return <FilePdfOutlined className="text-red-500" />;
      case "docx":
      case "doc":
        return <FileWordOutlined className="text-blue-500" />;
      case "xlsx":
      case "xls":
        return <FileExcelOutlined className="text-green-500" />;
      case "png":
      case "jpg":
      case "jpeg":
        return <FileImageOutlined className="text-purple-500" />;
      default:
        return <FileTextOutlined className="text-gray-500" />;
    }
  };

  const handleView = (document: Document) => {
    message.info(`Opening ${document.name}`);
  };

  const handleDownload = (document: Document) => {
    message.success(`Downloading ${document.name}`);
  };

  const handleDelete = (document: Document) => {
    Modal.confirm({
      title: "Delete Document",
      content: `Are you sure you want to delete "${document.name}"?`,
      okText: "Delete",
      okType: "danger",
      onOk: () => {
        message.success("Document deleted successfully");
      },
    });
  };

  const handleUpload = () => {
    setUploadModalVisible(true);
  };

  const columns: ColumnsType<Document> = [
    {
      title: "Document",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{getFileIcon(record.type)}</div>
          <div>
            <div className="font-medium text-gray-900">{text}</div>
            <div className="text-sm text-gray-500">{record.size}</div>
          </div>
        </div>
      ),
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (category) => <Tag color="blue">{category}</Tag>,
    },
    {
      title: "Tags",
      dataIndex: "tags",
      key: "tags",
      render: (tags: string[]) => (
        <div className="space-x-1">
          {tags.map((tag) => (
            <Tag key={tag} color="default" className="text-xs">
              {tag}
            </Tag>
          ))}
        </div>
      ),
    },
    {
      title: "Uploaded By",
      dataIndex: "uploadedBy",
      key: "uploadedBy",
      render: (name) => (
        <div className="flex items-center space-x-2">
          <Avatar size="small" icon={<FileTextOutlined />} />
          <span>{name}</span>
        </div>
      ),
    },
    {
      title: "Upload Date",
      dataIndex: "uploadedDate",
      key: "uploadedDate",
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="small">
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
            className="text-blue-600 hover:text-blue-700"
          >
            View
          </Button>
          <Button
            type="text"
            icon={<DownloadOutlined />}
            onClick={() => handleDownload(record)}
            className="text-green-600 hover:text-green-700"
          >
            Download
          </Button>
          <Button
            type="text"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
            className="text-red-600 hover:text-red-700"
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchText.toLowerCase()) ||
      doc.tags.some((tag) =>
        tag.toLowerCase().includes(searchText.toLowerCase())
      );
    const matchesCategory = !categoryFilter || doc.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const totalSize = documents.reduce((acc, doc) => {
    const size = parseFloat(doc.size.replace(/[^\d.]/g, ""));
    const unit = doc.size.includes("MB") ? 1024 : 1;
    return acc + size * unit;
  }, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Title level={2} className="!mb-2">
            Document Management
          </Title>
          <Text className="text-gray-600">
            Manage and organize factory documents
          </Text>
        </div>
        <Button
          type="primary"
          icon={<UploadOutlined />}
          onClick={handleUpload}
          className="shadow-sm"
        >
          Upload Document
        </Button>
      </div>

      {/* Statistics */}
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={8}>
          <Card className="shadow-sm">
            <Statistic
              title="Total Documents"
              value={documents.length}
              prefix={<FileTextOutlined className="text-primary-600" />}
              valueStyle={{ color: "#0ea5e9" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="shadow-sm">
            <Statistic
              title="Storage Used"
              value={totalSize.toFixed(1)}
              suffix="KB"
              prefix={<FolderOutlined className="text-green-600" />}
              valueStyle={{ color: "#22c55e" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="shadow-sm">
            <Statistic
              title="Categories"
              value={new Set(documents.map((d) => d.category)).size}
              prefix={<FolderOutlined className="text-purple-600" />}
              valueStyle={{ color: "#8b5cf6" }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters */}
      <Card className="shadow-sm">
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={8}>
            <Search
              placeholder="Search documents..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              prefix={<SearchOutlined />}
            />
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Select
              placeholder="Filter by category"
              value={categoryFilter}
              onChange={setCategoryFilter}
              allowClear
              className="w-full"
            >
              <Option value="Production">Production</Option>
              <Option value="HR">HR</Option>
              <Option value="Quality Control">Quality Control</Option>
              <Option value="Planning">Planning</Option>
              <Option value="Safety">Safety</Option>
            </Select>
          </Col>
        </Row>
      </Card>

      {/* Documents Table */}
      <Card className="shadow-sm">
        <Table
          columns={columns}
          dataSource={filteredDocuments}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} documents`,
          }}
        />
      </Card>

      {/* Upload Modal */}
      <Modal
        title="Upload Document"
        open={uploadModalVisible}
        onCancel={() => setUploadModalVisible(false)}
        footer={null}
        width={600}
      >
        <div className="space-y-4">
          <Upload.Dragger
            name="file"
            multiple
            beforeUpload={() => {
              message.success("Document uploaded successfully");
              setUploadModalVisible(false);
              return false;
            }}
          >
            <p className="ant-upload-drag-icon">
              <UploadOutlined />
            </p>
            <p className="ant-upload-text">
              Click or drag files to this area to upload
            </p>
            <p className="ant-upload-hint">
              Support for single or bulk upload. Strictly prohibited from
              uploading company data or other banned files.
            </p>
          </Upload.Dragger>
        </div>
      </Modal>
    </div>
  );
};

export default Documents;
