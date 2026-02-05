import React, { useState } from 'react';
import { InvoiceItem, InvoiceHeader } from '../types/invoice';
import { formatDate } from '../utils/calculations';

interface InvoiceFormProps {
  onSubmit: (header: InvoiceHeader, items: InvoiceItem[]) => void;
}

const InvoiceForm: React.FC<InvoiceFormProps> = ({ onSubmit }) => {
  const [header, setHeader] = useState<InvoiceHeader>({
    creditNoteNo: '',
    date: '',
    invoiceNo: '',
    invoiceDate: '',
  });

  const [items, setItems] = useState<InvoiceItem[]>([
    {
      id: '1',
      description: '',
      hsnSac: '',
      quantity: 1,
      rate: 0,
      amount: 0,
    },
  ]);

  const handleHeaderChange = (field: keyof InvoiceHeader, value: string) => {
    setHeader({ ...header, [field]: value });
  };

  const handleItemChange = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...items];
    
    // Convert to number for numeric fields
    if (field === 'quantity' || field === 'rate') {
      newItems[index] = { ...newItems[index], [field]: Number(value) };
    } else {
      newItems[index] = { ...newItems[index], [field]: value };
    }

    // Auto-calculate amount when quantity or rate changes
    if (field === 'quantity' || field === 'rate') {
      const quantity = Number(newItems[index].quantity);
      const rate = Number(newItems[index].rate);
      newItems[index].amount = quantity * rate;
    }

    setItems(newItems);
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        id: String(items.length + 1),
        description: '',
        hsnSac: '',
        quantity: 1,
        rate: 0,
        amount: 0,
      },
    ]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      const newItems = items.filter((_, i) => i !== index);
      setItems(newItems);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!header.creditNoteNo || !header.date || !header.invoiceNo || !header.invoiceDate) {
      alert('Please fill all invoice header fields');
      return;
    }

    if (items.some(item => !item.description || !item.hsnSac || item.quantity <= 0 || item.rate <= 0)) {
      alert('Please fill all item fields correctly');
      return;
    }

    onSubmit(header, items);
  };

  return (
    <div className="form-container">
      <h2 className="form-title">📋 Credit Note Generator</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Invoice Header Section */}
        <div className="form-section">
          <h3 className="form-section-title">Invoice Details</h3>
          <div className="form-grid">
            <div className="form-field">
              <label className="form-label">Credit Note No *</label>
              <input
                type="text"
                className="form-input"
                value={header.creditNoteNo}
                onChange={(e) => handleHeaderChange('creditNoteNo', e.target.value)}
                placeholder="CN/2026/001"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Credit Note Date *</label>
              <input
                type="date"
                className="form-input"
                value={header.date}
                onChange={(e) => handleHeaderChange('date', e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Original Invoice No *</label>
              <input
                type="text"
                className="form-input"
                value={header.invoiceNo}
                onChange={(e) => handleHeaderChange('invoiceNo', e.target.value)}
                placeholder="INV/2026/001"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label">Original Invoice Date *</label>
              <input
                type="date"
                className="form-input"
                value={header.invoiceDate}
                onChange={(e) => handleHeaderChange('invoiceDate', e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        {/* Items Section */}
        <div className="form-section">
          <h3 className="form-section-title">Items/Services</h3>
          <div className="items-section">
            {items.map((item, index) => (
              <div key={item.id} className="item-row">
                <div className="item-header">
                  <span className="item-number">Item #{index + 1}</span>
                  {items.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => removeItem(index)}
                      style={{ padding: '6px 12px', fontSize: '12px' }}
                    >
                      ✕ Remove
                    </button>
                  )}
                </div>
                <div className="form-grid">
                  <div className="form-field" style={{ gridColumn: 'span 2' }}>
                    <label className="form-label">Description *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={item.description}
                      onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                      placeholder="Product or Service Description"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">HSN/SAC Code *</label>
                    <input
                      type="text"
                      className="form-input"
                      value={item.hsnSac}
                      onChange={(e) => handleItemChange(index, 'hsnSac', e.target.value)}
                      placeholder="998311"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Quantity *</label>
                    <input
                      type="number"
                      className="form-input"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                      min="1"
                      step="1"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Rate (₹) *</label>
                    <input
                      type="number"
                      className="form-input"
                      value={item.rate}
                      onChange={(e) => handleItemChange(index, 'rate', e.target.value)}
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Amount (₹)</label>
                    <input
                      type="number"
                      className="form-input"
                      value={item.amount.toFixed(2)}
                      readOnly
                      style={{ background: '#f7fafc', cursor: 'not-allowed' }}
                    />
                  </div>
                </div>
              </div>
            ))}
            
            <button
              type="button"
              className="btn btn-secondary"
              onClick={addItem}
              style={{ width: '100%', marginTop: '12px' }}
            >
              ➕ Add Another Item
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <div className="btn-group" style={{ justifyContent: 'center' }}>
          <button type="submit" className="btn btn-primary" style={{ padding: '14px 40px', fontSize: '16px' }}>
            🎯 Generate Credit Note
          </button>
        </div>
      </form>
    </div>
  );
};

export default InvoiceForm;
