import React from 'react';
import { InvoiceData, LineItem } from '../types';

interface InvoiceFormProps {
  data: InvoiceData;
  onDataChange: <K extends keyof InvoiceData>(section: K, data: InvoiceData[K]) => void;
  onLineItemChange: (index: number, item: LineItem) => void;
  onAddLineItem: () => void;
  onRemoveLineItem: (index: number) => void;
}

const InputField: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string;}> = ({ label, value, onChange, type = 'text' }) => (
    <div>
        <label className="block text-sm font-medium text-black">{label}</label>
        <input type={type} value={value} onChange={onChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
    </div>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4 border-b pb-2 text-black">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>
    </div>
);

const InvoiceForm: React.FC<InvoiceFormProps> = ({ data, onDataChange, onLineItemChange, onAddLineItem, onRemoveLineItem }) => {
    
    const formatCurrency = (amount: number, currency: string) => {
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: currency,
        }).format(amount);
    };

    // FIX: Constrained generic type `K` to only include keys for object   properties and adjusted `value` type to `string` to match usage, resolving a TypeScript error.
    const handleSectionChange = <K extends 'businessDetails' | 'clientDetails' | 'invoiceDetails'>(section: K, field: keyof InvoiceData[K], value: string) => {
        onDataChange(section, { ...data[section], [field]: value });
    };

    const lineItemInputClasses = "mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm";

    return (
        <div className="space-y-6">
            <Section title="Business Details">
                <InputField label="Company Name" value={data.businessDetails.companyName} onChange={e => handleSectionChange('businessDetails', 'companyName', e.target.value)} />
                <InputField label="Address" value={data.businessDetails.address} onChange={e => handleSectionChange('businessDetails', 'address', e.target.value)} />
                <InputField label="Phone" value={data.businessDetails.phone} onChange={e => handleSectionChange('businessDetails', 'phone', e.target.value)} />
                <InputField label="Email" value={data.businessDetails.email} onChange={e => handleSectionChange('businessDetails', 'email', e.target.value)} />
                <InputField label="Website" value={data.businessDetails.website} onChange={e => handleSectionChange('businessDetails', 'website', e.target.value)} />
            </Section>

            <Section title="Client Details">
                <InputField label="Client Name" value={data.clientDetails.clientName} onChange={e => handleSectionChange('clientDetails', 'clientName', e.target.value)} />
                <InputField label="Client Address" value={data.clientDetails.clientAddress} onChange={e => handleSectionChange('clientDetails', 'clientAddress', e.target.value)} />
                <InputField label="Client Contact" value={data.clientDetails.clientContact} onChange={e => handleSectionChange('clientDetails', 'clientContact', e.target.value)} />
            </Section>

            <Section title="Invoice Details">
                <InputField label="Invoice Number" value={data.invoiceDetails.invoiceNumber} onChange={e => handleSectionChange('invoiceDetails', 'invoiceNumber', e.target.value)} />
                <InputField label="Issue Date" type="date" value={data.invoiceDetails.issueDate} onChange={e => handleSectionChange('invoiceDetails', 'issueDate', e.target.value)} />
                <InputField label="Due Date" type="date" value={data.invoiceDetails.dueDate} onChange={e => handleSectionChange('invoiceDetails', 'dueDate', e.target.value)} />
                <InputField label="Payment Terms" value={data.invoiceDetails.paymentTerms} onChange={e => handleSectionChange('invoiceDetails', 'paymentTerms', e.target.value)} />
                <div>
                  <label className="block text-sm font-medium text-black">Currency</label>
                  <select value={data.invoiceDetails.currency} onChange={e => handleSectionChange('invoiceDetails', 'currency', e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                    <option>GHS</option>
                    <option>USD</option>
                    <option>EUR</option>
                    <option>GBP</option>
                  </select>
                </div>
            </Section>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 border-b pb-2 text-black">Line Items</h2>
                {data.lineItems.map((item, index) => (
                    <div key={item.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 mb-4 p-4 border rounded-md relative">
                        <div className="sm:col-span-4">
                            <label className="block text-sm font-medium text-black">Description</label>
                            <input type="text" value={item.description} onChange={e => onLineItemChange(index, {...item, description: e.target.value})} className={lineItemInputClasses} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-black">Qty</label>
                            <input type="number" value={item.quantity} onChange={e => onLineItemChange(index, {...item, quantity: parseFloat(e.target.value) || 0})} className={lineItemInputClasses} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-black">Unit Price</label>
                            <input type="number" value={item.unitPrice} onChange={e => onLineItemChange(index, {...item, unitPrice: parseFloat(e.target.value) || 0})} className={lineItemInputClasses} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-black">Amount</label>
                            <input type="text" value={formatCurrency(item.quantity * item.unitPrice, data.invoiceDetails.currency)} readOnly className={`${lineItemInputClasses} bg-gray-100`} />
                        </div>
                        <div className="sm:col-span-2 flex items-end">
                            <button onClick={() => onRemoveLineItem(index)} className="text-red-500 hover:text-red-700 transition-colors w-full h-10 mt-1 sm:mt-0 flex items-center justify-center rounded-md border border-red-300 hover:bg-red-50">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 3a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zM4 6a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM5 9a1 1 0 00-1 1v6a2 2 0 002 2h8a2 2 0 002-2v-6a1 1 0 10-2 0v6H6v-6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                            </button>
                        </div>
                    </div>
                ))}
                <button onClick={onAddLineItem} className="bg-green-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-green-700 transition duration-300 shadow">Add Item</button>
            </div>
            
            <Section title="Totals & Notes">
                <div>
                    <label className="block text-sm font-medium text-black">Other Charges (Shipping, etc.)</label>
                    <input type="number" value={data.totals.otherCharges} onChange={e => onDataChange('totals', {...data.totals, otherCharges: parseFloat(e.target.value) || 0})} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-black">Workmanship</label>
                    <input type="number" value={data.totals.workmanship} onChange={e => onDataChange('totals', {...data.totals, workmanship: parseFloat(e.target.value) || 0})} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-black">T&T (Transportation & Tolls)</label>
                    <input type="number" value={data.totals.tnt} onChange={e => onDataChange('totals', {...data.totals, tnt: parseFloat(e.target.value) || 0})} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-black">Notes & Payment Terms</label>
                    <textarea value={data.notes} onChange={e => onDataChange('notes', e.target.value)} rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"></textarea>
                </div>
            </Section>
            
        </div>
    );
};

export default InvoiceForm;