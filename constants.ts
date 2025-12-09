import { InvoiceData } from './types';
import { v4 as uuidv4 } from 'uuid';  // ✅ import UUID generator

export const initialInvoiceData: InvoiceData = {
  businessDetails: {
    companyName: 'Who Knows Aluminum Ventures',
    address: 'Accra/Ayigbe Town',
    phone: '0554042322',
    email: 'contact@wkaventures.com',
    website: 'www.wkaventures.com',
  },
  clientDetails: {
    clientName: 'Client/Company Name',
    clientAddress: 'Client Street Address, City, State, ZIP',
    clientContact: 'Client contact person, email, phone',
  },
  invoiceDetails: {
    invoiceNumber: '', // Now generated dynamically in App.tsx
    issueDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString().split('T')[0],
    paymentTerms: 'Net 30',
    currency: 'GHS',
  },
  lineItems: [
    {
      id: uuidv4(),  // ✅ replaced crypto.randomUUID() with uuidv4()
      description: 'Service or Product Description',
      quantity: 1,
      unitPrice: 100,
    },
  ],
  totals: {
    subtotal: 0,
    otherCharges: 0,
    workmanship: 0,
    tnt: 0,
    total: 0,
  },
  notes: 'Thank you for working with Us.',
};
