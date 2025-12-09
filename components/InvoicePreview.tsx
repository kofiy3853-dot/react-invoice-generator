import React from 'react';
import { InvoiceData } from '../types';

const InvoicePreview: React.FC<{ data: InvoiceData }> = ({ data }) => {
  const { businessDetails, clientDetails, invoiceDetails, lineItems, totals, notes } = data;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: invoiceDetails.currency,
    }).format(amount);
  };
  
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg" id="invoice-preview">
      {/* Header */}
      <header className="flex justify-between items-start pb-6 border-b-2 border-gray-200">
        <div>
          <h1 className="text-3xl font-bold text-black">{businessDetails.companyName}</h1>
          <p className="text-black">{businessDetails.address}</p>
          <p className="text-black">{businessDetails.phone}</p>
          <p className="text-black">{businessDetails.email}</p>
          {businessDetails.website && <p className="text-black">{businessDetails.website}</p>}
        </div>
        <div className="text-right">
          <h2 className="text-4xl font-bold text-black uppercase">Invoice</h2>
          <p className="text-black mt-2"># {invoiceDetails.invoiceNumber}</p>
        </div>
      </header>

      {/* Bill To & Dates */}
      <section className="grid grid-cols-2 gap-4 mt-6">
        <div>
          <h3 className="text-sm font-semibold uppercase text-black">Bill To</h3>
          <p className="font-bold text-black">{clientDetails.clientName}</p>
          <p className="text-black">{clientDetails.clientAddress}</p>
          <p className="text-black">{clientDetails.clientContact}</p>
        </div>
        <div className="text-right">
          <div className="mb-2">
            <p className="font-semibold text-black">Issue Date:</p>
            <p className="text-black">{invoiceDetails.issueDate}</p>
          </div>
          <div>
            <p className="font-semibold text-black">Due Date:</p>
            <p className="text-black">{invoiceDetails.dueDate}</p>
          </div>
        </div>
      </section>

      {/* Line Items Table */}
      <section className="mt-8">
        <table className="w-full text-left text-black">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-sm font-semibold uppercase text-black">Description</th>
              <th className="p-3 text-sm font-semibold uppercase text-black text-right">Qty</th>
              <th className="p-3 text-sm font-semibold uppercase text-black text-right">Unit Price</th>
              <th className="p-3 text-sm font-semibold uppercase text-black text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {lineItems.map((item) => (
              <tr key={item.id} className="border-b border-gray-200">
                <td className="p-3">{item.description}</td>
                <td className="p-3 text-right">{item.quantity}</td>
                <td className="p-3 text-right">{formatCurrency(item.unitPrice)}</td>
                <td className="p-3 text-right font-medium">{formatCurrency(item.quantity * item.unitPrice)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Totals */}
      <section className="flex justify-end mt-6">
        <div className="w-full max-w-xs space-y-2 text-black">
          <div className="flex justify-between">
            <p>Subtotal:</p>
            <p className="font-medium">{formatCurrency(totals.subtotal)}</p>
          </div>
          {totals.otherCharges > 0 && (
             <div className="flex justify-between">
                <p>Other Charges:</p>
                <p className="font-medium">{formatCurrency(totals.otherCharges)}</p>
            </div>
          )}
          {totals.workmanship > 0 && (
             <div className="flex justify-between">
                <p>Workmanship:</p>
                <p className="font-medium">{formatCurrency(totals.workmanship)}</p>
            </div>
          )}
           {totals.tnt > 0 && (
             <div className="flex justify-between">
                <p>T&T:</p>
                <p className="font-medium">{formatCurrency(totals.tnt)}</p>
            </div>
          )}
          <div className="flex justify-between pt-2 border-t-2 border-gray-300">
            <p className="font-bold text-lg text-black">Total Due:</p>
            <p className="font-bold text-lg text-black">{formatCurrency(totals.total)}</p>
          </div>
        </div>
      </section>

      {/* Notes & Footer */}
      <footer className="mt-8 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-semibold uppercase text-black mb-2">Notes & Terms</h3>
        <p className="text-black text-sm whitespace-pre-wrap">{notes}</p>
        <p className="text-center text-black text-xs mt-8">
          Payment Terms: {invoiceDetails.paymentTerms}
        </p>
      </footer>
    </div>
  );
};

export default InvoicePreview;