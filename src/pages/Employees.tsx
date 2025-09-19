import React, { useState } from "react";
import { Typography, Modal, message, Button, Space } from "antd";
import { PlusOutlined, DownloadOutlined } from "@ant-design/icons";
import EmployeeTable from "../components/employees/EmployeeTable";
import EmployeeForm from "../components/employees/EmployeeForm";
import EmployeeModal from "../components/employees/EmployeeModal";
import type { Employee } from "../types";

const { Title } = Typography;

const Employees: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: "1",
      employeeId: "EMP001",
      name: "John Smith",
      email: "john.smith@coirfactory.com",
      phone: "+1-555-0101",
      department: "Production",
      position: "Production Manager",
      salary: 5500,
      joinDate: new Date("2023-01-15"),
      status: "active",
      address: "123 Main Street, Springfield, IL 62701",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      createdAt: new Date("2023-01-15"),
      updatedAt: new Date("2024-06-01"),
    },
    {
      id: "2",
      employeeId: "EMP002",
      name: "Sarah Wilson",
      email: "sarah.wilson@coirfactory.com",
      phone: "+1-555-0102",
      department: "Quality Control",
      position: "QC Manager",
      salary: 4800,
      joinDate: new Date("2023-03-20"),
      status: "active",
      address: "456 Oak Avenue, Springfield, IL 62702",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      createdAt: new Date("2023-03-20"),
      updatedAt: new Date("2024-05-15"),
    },
    {
      id: "3",
      employeeId: "EMP003",
      name: "Michael Johnson",
      email: "michael.johnson@coirfactory.com",
      phone: "+1-555-0103",
      department: "Sales",
      position: "Sales Manager",
      salary: 5200,
      joinDate: new Date("2023-02-10"),
      status: "active",
      address: "789 Pine Street, Springfield, IL 62703",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      createdAt: new Date("2023-02-10"),
      updatedAt: new Date("2024-04-20"),
    },
    {
      id: "4",
      employeeId: "EMP004",
      name: "Emily Davis",
      email: "emily.davis@coirfactory.com",
      phone: "+1-555-0104",
      department: "HR",
      position: "HR Manager",
      salary: 4900,
      joinDate: new Date("2023-04-05"),
      status: "active",
      address: "321 Elm Street, Springfield, IL 62704",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      createdAt: new Date("2023-04-05"),
      updatedAt: new Date("2024-03-10"),
    },
    {
      id: "5",
      employeeId: "EMP005",
      name: "Robert Brown",
      email: "robert.brown@coirfactory.com",
      phone: "+1-555-0105",
      department: "Production",
      position: "Supervisor",
      salary: 3800,
      joinDate: new Date("2023-05-12"),
      status: "inactive",
      address: "654 Maple Drive, Springfield, IL 62705",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      createdAt: new Date("2023-05-12"),
      updatedAt: new Date("2024-02-28"),
    },
  ]);

  const [isFormModalVisible, setIsFormModalVisible] = useState(false);
  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAdd = () => {
    setEditingEmployee(null);
    setIsFormModalVisible(true);
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setIsFormModalVisible(true);
  };

  const handleView = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsViewModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setEmployees(employees.filter((e) => e.id !== id));
    message.success("Employee deleted successfully");
  };

  const handleFormSubmit = (values: any) => {
    setLoading(true);

    setTimeout(() => {
      if (editingEmployee) {
        // Update existing employee
        setEmployees(
          employees.map((e) =>
            e.id === editingEmployee.id
              ? { ...editingEmployee, ...values, updatedAt: new Date() }
              : e
          )
        );
        message.success("Employee updated successfully");
      } else {
        // Add new employee
        const newEmployee: Employee = {
          id: Date.now().toString(),
          ...values,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        setEmployees([...employees, newEmployee]);
        message.success("Employee created successfully");
      }

      setLoading(false);
      setIsFormModalVisible(false);
      setEditingEmployee(null);
    }, 1000);
  };

  const handleFormCancel = () => {
    setIsFormModalVisible(false);
    setEditingEmployee(null);
  };

  const handleExport = () => {
    message.info("Export functionality will be implemented");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Title level={2} className="!mb-2">
            Employee Management
          </Title>
          <p className="text-gray-600">
            Manage your factory workforce and employee information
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
            Add Employee
          </Button>
        </Space>
      </div>

      <EmployeeTable
        employees={employees}
        loading={false}
        onAdd={handleAdd}
        onEdit={handleEdit}
        onView={handleView}
        onDelete={handleDelete}
      />

      {/* Form Modal */}
      <Modal
        title={editingEmployee ? "Edit Employee" : "Add New Employee"}
        open={isFormModalVisible}
        onCancel={handleFormCancel}
        footer={null}
        width={900}
        destroyOnClose
      >
        <EmployeeForm
          employee={editingEmployee || undefined}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          loading={loading}
        />
      </Modal>

      {/* View Modal */}
      <EmployeeModal
        employee={selectedEmployee}
        visible={isViewModalVisible}
        onClose={() => setIsViewModalVisible(false)}
      />
    </div>
  );
};

export default Employees;
