import React, { useRef } from 'react';
import { InvoiceData } from '../types/invoice';

interface InvoiceTemplateProps {
  data: InvoiceData;
}

const InvoiceTemplate: React.FC<InvoiceTemplateProps> = ({ data }) => {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return '';
    // If already in DD-MM-YYYY format, return as is
    if (dateStr.includes('/') || dateStr.includes('-') && dateStr.split('-')[0].length === 2) {
      return dateStr;
    }
    // Convert from YYYY-MM-DD to DD-MM-YYYY
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    return dateStr;
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (!invoiceRef.current) return;

    try {
      const html2canvas = (await import('html2canvas')).default;
      const jsPDF = (await import('jspdf')).default;

      const canvas = await html2canvas(invoiceRef.current, {
        scale: 1.5,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.85);
      const pdf = new jsPDF('p', 'mm', 'a4', true);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 5;

      pdf.addImage(imgData, 'JPEG', imgX, imgY, imgWidth * ratio, imgHeight * ratio, undefined, 'FAST');
      pdf.save(`credit-note-${data.header.creditNoteNo}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try using Print instead.');
    }
  };

  const subtotal = data.items.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="invoice-preview">
      <div className="btn-group" style={{ marginBottom: '20px', justifyContent: 'center' }}>
        <button className="btn btn-primary" onClick={handlePrint}>
          🖨️ Print Invoice
        </button>
        <button className="btn btn-secondary" onClick={handleDownloadPDF}>
          📥 Download PDF
        </button>
      </div>

      <div className="credit-note-wrapper" ref={invoiceRef}>
        <div className="credit-note-document">
          {/* Title */}
          <div className="cn-title">Credit Note</div>

          {/* Main Table Structure */}
          <table className="cn-main-table">
            <tbody>
              {/* Row 1: Company Details and Credit Note Info */}
              <tr>
                <td className="cn-company-cell" rowSpan={2}>
                  <div className="cn-company-name">{data.billFrom.name}</div>
                  <div className="cn-text">{data.billFrom.address}</div>
                  <div className="cn-text">{data.billFrom.city},</div>
                  <div className="cn-text">{data.billFrom.pincode}</div>
                  <div className="cn-text">{data.billFrom.state}</div>
                  <div className="cn-text">{data.billFrom.phone}</div>
                  <div className="cn-text">{data.billFrom.email}</div>
                  <div className="cn-text">{data.billFrom.gstin}</div>
                </td>
                <td className="cn-info-label"><strong>Credit Note No:</strong>{data.header.creditNoteNo}</td>
                <td className="cn-info-value"><strong>Dated:</strong>{formatDisplayDate(data.header.date)}</td>
              </tr>
              <tr>
                <td className="cn-info-label"><strong>Invoice No:</strong>{data.header.invoiceNo}</td>
                <td className="cn-info-value"><strong>Invoice Date:</strong> {formatDisplayDate(data.header.invoiceDate)}</td>
              </tr>

              {/* Row 2: Bill To with Dispatch/Destination/Remark */}
              <tr>
                <td className="cn-billto-cell" rowSpan={2}>
                  <div className="cn-section-title">Bill To,</div>
                  <div className="cn-company-name">{data.billTo.name}</div>
                  <div className="cn-text">{data.billTo.address}</div>
                  <div className="cn-text">{data.billTo.city} {data.billTo.state}{data.billTo.pincode}</div>
                  <div className="cn-text">GSTIN/UIN:{data.billTo.gstin}</div>
                </td>
                <td className="cn-info-label"><strong>Dispatchedthrough</strong></td>
                <td className="cn-info-value"><strong>Destination</strong></td>
              </tr>

              {/* Row 3: Remark/Reason */}
              <tr>
                <td className="cn-info-label" colSpan={2}><strong>Remark/Reason</strong></td>
              </tr>
            </tbody>
          </table>

          {/* Items Table */}
          <table className="cn-items-table">
            <thead>
              <tr>
                <th className="cn-th" style={{ width: '5%' }}>S.No</th>
                <th className="cn-th" style={{ width: '35%' }}>Description of Goods</th>
                <th className="cn-th" style={{ width: '12%' }}>HSN/SAC</th>
                <th className="cn-th" style={{ width: '10%' }}>Quantity</th>
                <th className="cn-th" style={{ width: '8%' }}>Unit</th>
                <th className="cn-th" style={{ width: '12%' }}>Unit<br/>Price</th>
                <th className="cn-th" style={{ width: '18%' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item, index) => {
                const itemAmount = Number(item.amount);
                const itemCgst = (itemAmount * 9) / 100;
                const itemSgst = (itemAmount * 9) / 100;
                const itemTotal = itemAmount + itemCgst + itemSgst;
                return (
                  <tr key={item.id}>
                    <td className="cn-td-center">{index + 1}</td>
                    <td className="cn-td">{item.description}</td>
                    <td className="cn-td-center">{item.hsnSac}</td>
                    <td className="cn-td-center">{Number(item.quantity)}</td>
                    <td className="cn-td-center">KGS</td>
                    <td className="cn-td-right">{Number(item.rate).toFixed(2)}</td>
                    <td className="cn-td-right">{itemTotal.toFixed(2)}</td>
                  </tr>
                );
              })}
              {/* Empty rows to match the PDF style */}
              {Array.from({ length: Math.max(0, 3 - data.items.length) }).map((_, i) => (
                <tr key={`empty-${i}`} className="cn-empty-row">
                  <td className="cn-td-center">&nbsp;</td>
                  <td className="cn-td">&nbsp;</td>
                  <td className="cn-td-center">&nbsp;</td>
                  <td className="cn-td-center">&nbsp;</td>
                  <td className="cn-td-center">&nbsp;</td>
                  <td className="cn-td-right">&nbsp;</td>
                  <td className="cn-td-right">&nbsp;</td>
                </tr>
              ))}
              {/* Total Row */}
              <tr className="cn-total-row">
                <td className="cn-td-center">&nbsp;</td>
                <td className="cn-td-center"><strong>Total</strong></td>
                <td className="cn-td-center">&nbsp;</td>
                <td className="cn-td-center"><strong>{data.items.reduce((sum, item) => sum + Number(item.quantity), 0)}</strong></td>
                <td className="cn-td-center">&nbsp;</td>
                <td className="cn-td-right">&nbsp;</td>
                <td className="cn-td-right"><strong>{data.totalAmount.toFixed(2)}</strong></td>
              </tr>
            </tbody>
          </table>

          {/* Amount in Words */}
          <table className="cn-main-table" style={{ marginTop: '-1px' }}>
            <tbody>
              <tr>
                <td colSpan={3} className="cn-words-cell">
                  <strong>TotalAmount(inWords):</strong><br/>
                  <strong>{data.amountInWords}</strong>
                </td>
              </tr>
            </tbody>
          </table>

          {/* Tax Calculation Table */}
          <table className="cn-tax-table">
            <thead>
              <tr>
                <th className="cn-th" rowSpan={2} style={{ width: '12%' }}>HSN/SAC</th>
                <th className="cn-th" rowSpan={2} style={{ width: '15%' }}>Taxable<br/>Value</th>
                <th className="cn-th" colSpan={2}>CGST</th>
                <th className="cn-th" colSpan={2}>SGST</th>
                <th className="cn-th" rowSpan={2} style={{ width: '15%' }}>Total</th>
              </tr>
              <tr>
                <th className="cn-th" style={{ width: '10%' }}>Rate</th>
                <th className="cn-th" style={{ width: '14%' }}>Amount</th>
                <th className="cn-th" style={{ width: '10%' }}>Rate</th>
                <th className="cn-th" style={{ width: '14%' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item, index) => {
                const itemAmount = Number(item.amount);
                const itemCgst = (itemAmount * 9) / 100;
                const itemSgst = (itemAmount * 9) / 100;
                const itemTotal = itemAmount + itemCgst + itemSgst;
                return (
                  <tr key={index}>
                    <td className="cn-td-center">{item.hsnSac}</td>
                    <td className="cn-td-right">{itemAmount.toFixed(2)}</td>
                    <td className="cn-td-center">9.00%</td>
                    <td className="cn-td-right">{itemCgst.toFixed(2)}</td>
                    <td className="cn-td-center">9.00%</td>
                    <td className="cn-td-right">{itemSgst.toFixed(2)}</td>
                    <td className="cn-td-right">{itemTotal.toFixed(2)}</td>
                  </tr>
                );
              })}
              <tr className="cn-total-row">
                <td className="cn-td-center"><strong>Total</strong></td>
                <td className="cn-td-right"><strong>{subtotal.toFixed(2)}</strong></td>
                <td className="cn-td-center">&nbsp;</td>
                <td className="cn-td-right"><strong>{data.cgst.toFixed(2)}</strong></td>
                <td className="cn-td-center">&nbsp;</td>
                <td className="cn-td-right"><strong>{data.sgst.toFixed(2)}</strong></td>
                <td className="cn-td-right"><strong>{data.totalAmount.toFixed(2)}</strong></td>
              </tr>
            </tbody>
          </table>

          {/* Tax Amount in Words and Signature */}
          <table className="cn-main-table" style={{ marginTop: '-1px' }}>
            <tbody>
              <tr>
                <td className="cn-footer-left" colSpan={2}>
                  <div style={{ marginBottom: '8px' }}><strong>Tax Amount (in words) : {data.taxAmountInWords || data.amountInWords}</strong></div>
                  <div style={{ marginTop: '50px' }}>
                    <strong>Company's GSTIN/UIN:{data.billFrom.gstin}</strong>
                  </div>
                </td>
                <td className="cn-footer-right">
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ marginBottom: '60px' }}>For,{data.billFrom.name.toUpperCase().replace(/\s+/g, '')}</div>
                    <div>
                      <strong>Authorized Signatory</strong>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InvoiceTemplate;
