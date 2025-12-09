import React, { useState, useEffect, useCallback } from 'react';
import { InvoiceData, LineItem } from './types';
import { initialInvoiceData } from './constants';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { v4 as uuidv4 } from 'uuid'; // Replace crypto.randomUUID()

const getInitialInvoiceData = (): InvoiceData => {
  const currentYear = new Date().getFullYear();
  const lastCounterStr = localStorage.getItem('invoiceCounter') || '0';
  const lastYearStr = localStorage.getItem('invoiceYear') || String(currentYear);

  const lastYear = parseInt(lastYearStr, 10);
  const lastCounter = parseInt(lastCounterStr, 10);
  const nextCounter = currentYear > lastYear ? 1 : lastCounter + 1;
  const newInvoiceNumber = `INV-${currentYear}-${String(nextCounter).padStart(3, '0')}`;

  return {
    ...initialInvoiceData,
    invoiceDetails: {
      ...initialInvoiceData.invoiceDetails,
      invoiceNumber: newInvoiceNumber,
    },
  };
};

const App: React.FC = () => {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(getInitialInvoiceData);

  const calculateTotals = useCallback(() => {
    const subtotal = invoiceData.lineItems.reduce(
      (acc, item) => acc + item.quantity * item.unitPrice,
      0
    );
    const total = subtotal + invoiceData.totals.otherCharges + invoiceData.totals.workmanship + invoiceData.totals.tnt;

    setInvoiceData(prevData => ({
      ...prevData,
      totals: { ...prevData.totals, subtotal, total },
    }));
  }, [invoiceData.lineItems, invoiceData.totals.otherCharges, invoiceData.totals.workmanship, invoiceData.totals.tnt]);

  useEffect(() => {
    calculateTotals();
  }, [calculateTotals]);

  const handleDataChange = <K extends keyof InvoiceData>(section: K, data: InvoiceData[K]) => {
    setInvoiceData(prevData => ({ ...prevData, [section]: data }));
  };

  const handleLineItemChange = (index: number, updatedItem: LineItem) => {
    const newLineItems = [...invoiceData.lineItems];
    newLineItems[index] = updatedItem;
    setInvoiceData(prevData => ({ ...prevData, lineItems: newLineItems }));
  };

  const addLineItem = () => {
    setInvoiceData(prevData => ({
      ...prevData,
      lineItems: [
        ...prevData.lineItems,
        {
          id: uuidv4(),
          description: '',
          quantity: 1,
          unitPrice: 0,
        },
      ],
    }));
  };

  const removeLineItem = (index: number) => {
    setInvoiceData(prevData => ({
      ...prevData,
      lineItems: prevData.lineItems.filter((_, i) => i !== index),
    }));
  };

  const handleDownloadPdf = async () => {
    const invoicePreviewElement = document.getElementById('invoice-preview');
    if (!invoicePreviewElement) return;

    const canvas = await html2canvas(invoicePreviewElement, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const ratio = canvasWidth / pdfWidth;
    const newCanvasHeight = canvasHeight / ratio;

    let heightLeft = newCanvasHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, newCanvasHeight);
    heightLeft -= pdfHeight;

    while (heightLeft > 0) {
      position = heightLeft - newCanvasHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, newCanvasHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`Invoice-${invoiceData.invoiceDetails.invoiceNumber}.pdf`);

    // Update counter in localStorage
    try {
      const parts = invoiceData.invoiceDetails.invoiceNumber.split('-');
      if (parts.length === 3) {
        const year = parseInt(parts[1], 10);
        const counter = parseInt(parts[2], 10);
        if (!isNaN(year) && !isNaN(counter)) {
          localStorage.setItem('invoiceCounter', String(counter));
          localStorage.setItem('invoiceYear', String(year));
        }
      }
    } catch (error) {
      console.error("Failed to update invoice counter in localStorage", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <header className="bg-white shadow-sm print:hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-black">Invoice Generator</h1>
          <button
            onClick={handleDownloadPdf}
            className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300 flex items-center shadow"
          >
            Download PDF
          </button>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="print:hidden">
            <InvoiceForm
              data={invoiceData}
              onDataChange={handleDataChange}
              onLineItemChange={handleLineItemChange}
              onAddLineItem={addLineItem}
              onRemoveLineItem={removeLineItem}
            />
          </div>
          <div className="print:w-full print:m-0 print:p-0 print:shadow-none">
            <InvoicePreview data={invoiceData} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
