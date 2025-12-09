export interface BusinessDetails {
  companyName: string;
  address: string;
  phone: string;
  email: string;
  website: string;
}

export interface ClientDetails {
  clientName: string;
  clientAddress: string;
  clientContact: string;
}

export interface InvoiceDetails {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  paymentTerms: string;
  currency: string;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Totals {
  subtotal: number;
  otherCharges: number;
  workmanship: number;
  tnt: number;
  total: number;
}

export interface InvoiceData {
  businessDetails: BusinessDetails;
  clientDetails: ClientDetails;
  invoiceDetails: InvoiceDetails;
  lineItems: LineItem[];
  totals: Totals;
  notes: string;
}