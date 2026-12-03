export type ClientType = 'company' | 'individual';

export interface Client {
  id: string;
  clientType: ClientType;
  name?: string | null;
  documentId?: string | null;
  companyName?: string | null;
  rnc?: string | null;
  contactPerson?: string | null;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}

export type LeadStatus = 'nuevo' | 'calificado' | 'propuesta' | 'ganado';

export interface LeadNote {
  id: string;
  text: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  title: string;
  company: string;
  value: number;
  status: LeadStatus;
  tags: string[];
  email: string;
  phone: string;
  notes: LeadNote[];
  createdAt: string;
  updatedAt: string;
}

export type ProductCategory = 'Hardware' | 'Licencias' | 'Servicios' | 'Consumibles' | 'Otros';

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderLineItem {
  productId: string;
  name: string;
  qty: number;
  price: number;
  subtotal: number;
}

export interface OrderLineItemInput {
  productId: string;
  name: string;
  qty: number;
  price: number;
}

export type SalesStatus = 'draft' | 'sale' | 'cancel';
export type InvoicedStatus = 'nothing' | 'to_invoice' | 'invoiced';

export interface SalesOrder {
  id: string;
  reference: string;
  client: string;
  date: string;
  salesperson: string;
  total: number;
  status: SalesStatus;
  invoicedStatus: InvoicedStatus;
  items: OrderLineItem[];
  createdAt: string;
  updatedAt: string;
}

export type PurchaseStatus = 'draft' | 'ordered' | 'received' | 'cancel';

export interface PurchasingOrder {
  id: string;
  reference: string;
  supplier: string;
  date: string;
  purchaser: string;
  total: number;
  status: PurchaseStatus;
  items: OrderLineItem[];
  createdAt: string;
  updatedAt: string;
}

export type InvoiceStatus = 'draft' | 'open' | 'paid' | 'overdue' | 'cancel';

export interface Invoice {
  id: string;
  reference: string;
  salesOrderId?: string | null;
  client: string;
  date: string;
  dueDate: string;
  total: number;
  amountPaid: number;
  amountDue: number;
  status: InvoiceStatus;
  items: OrderLineItem[];
  createdAt: string;
  updatedAt: string;
}

export type EmployeeDepartment =
  | 'Ventas'
  | 'Tecnología'
  | 'Finanzas'
  | 'Operaciones'
  | 'RRHH'
  | 'Marketing';

export type EmployeeStatus = 'active' | 'vacation' | 'inactive';

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: EmployeeDepartment;
  email: string;
  phone: string;
  salary: number;
  status: EmployeeStatus;
  createdAt: string;
  updatedAt: string;
}

export type CurrencyCode = 'DOP' | 'USD' | 'EUR';

export interface CompanySettings {
  id: string;
  companyName: string;
  rnc: string;
  address: string;
  phone: string;
  currency: CurrencyCode;
}

export interface DashboardMetrics {
  crm: {
    totalLeads: number;
    pipeline: {
      nuevo: number;
      calificado: number;
      propuesta: number;
      ganado: number;
    };
  };
  sales: {
    totalSales: number;
    recentSales: Array<{
      id: string;
      reference: string;
      client: string;
      date: string;
      total: number;
      status: SalesStatus;
    }>;
  };
  invoicing: {
    totalInvoiced: number;
    pendingCollect: number;
  };
  inventory: {
    lowStockCount: number;
  };
}

export interface BackendStatus {
  status: string;
  service: string;
  version: string;
  timestamp: string;
}

