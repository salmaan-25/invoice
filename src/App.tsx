import React, { useState } from 'react';
import InvoiceForm from './components/InvoiceForm';
import InvoiceTemplate from './components/InvoiceTemplate';
import Login from './components/Login';
import { InvoiceData, InvoiceItem, InvoiceHeader } from './types/invoice';
import { calculateGST, numberToWords } from './utils/calculations';
import { COMPANY_DETAILS, BILL_TO_DETAILS } from './config/companyConfig';
import './styles.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null);
  const [showInvoice, setShowInvoice] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setShowInvoice(false);
    setInvoiceData(null);
  };

  const handleGenerateInvoice = (header: InvoiceHeader, items: InvoiceItem[]) => {
    const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
    const { cgst, sgst, total } = calculateGST(subtotal);
    const amountInWords = numberToWords(total);
    const taxAmount = cgst + sgst;
    const taxAmountInWords = numberToWords(taxAmount);

    const invoice: InvoiceData = {
      header,
      billFrom: COMPANY_DETAILS,
      billTo: BILL_TO_DETAILS,
      items,
      cgst,
      sgst,
      totalAmount: total,
      amountInWords,
      taxAmountInWords,
    };

    setInvoiceData(invoice);
    setShowInvoice(true);
  };

  const handleCreateNew = () => {
    setShowInvoice(false);
    setInvoiceData(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <div style={{ textAlign: 'right', padding: '20px' }}>
        <button
          className="btn btn-danger"
          onClick={handleLogout}
          style={{ padding: '8px 16px', fontSize: '14px' }}
        >
          🚪 Logout
        </button>
      </div>
      
      {!showInvoice && <InvoiceForm onSubmit={handleGenerateInvoice} />}
      
      {showInvoice && invoiceData && (
        <>
          <InvoiceTemplate data={invoiceData} />
          <div style={{ textAlign: 'center', marginTop: '20px', marginBottom: '40px' }}>
            <button 
              className="btn btn-primary" 
              onClick={handleCreateNew}
              style={{ padding: '14px 40px', fontSize: '16px' }}
            >
              ➕ Create New Credit Note
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
