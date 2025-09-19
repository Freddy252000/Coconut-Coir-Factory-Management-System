// Common types for the application
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'hr' | 'employee';
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  unit: string;
  image?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface Employee {
  id: string;
  employeeId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  salary: number;
  joinDate: Date;
  status: 'active' | 'inactive';
  address: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SalaryRecord {
  id: string;
  employeeId: string;
  employee: Employee;
  month: string;
  year: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: 'pending' | 'paid' | 'cancelled';
  paidDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Report {
  id: string;
  title: string;
  type: 'monthly' | 'quarterly' | 'yearly';
  period: string;
  data: any;
  generatedBy: string;
  createdAt: Date;
}

export interface DashboardStats {
  totalProducts: number;
  totalEmployees: number;
  totalSalaryPaid: number;
  monthlyRevenue: number;
  lowStockProducts: number;
  pendingSalaries: number;
}

export interface MenuItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  children?: MenuItem[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
