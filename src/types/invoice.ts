export interface InvoiceItem {
  id: string;
  description: string;
  hsnSac: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface CompanyDetails {
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin: string;
  phone: string;
  email: string;
}

export interface BillTo {
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin: string;
}

export interface InvoiceHeader {
  creditNoteNo: string;
  date: string;
  invoiceNo: string;
  invoiceDate: string;
}

export interface InvoiceData {
  header: InvoiceHeader;
  billFrom: CompanyDetails;
  billTo: BillTo;
  items: InvoiceItem[];
  cgst: number;
  sgst: number;
  totalAmount: number;
  amountInWords: string;
  taxAmountInWords?: string;
}
