import { CompanyDetails, BillTo } from '../types/invoice';

// Fixed company details (Bill From) - You can modify these
export const COMPANY_DETAILS: CompanyDetails = {
  name: 'PATTABIRAMAN ENTERPRISES',
  address: '164, NENMELI RAJESWARI NAGAR,',
  city: 'THIRUKALUKUNDRAM, Chengalpattu,Chengalpattu',
  state: 'Tamil Nadu',
  pincode: '603003',
  gstin: '33JACPP7182K1Z6',
  phone: '7373885219',
  email: 'shanthipattabienterprises@gmail.com',
};

// Fixed Bill To details - You can modify these
export const BILL_TO_DETAILS: BillTo = {
  name: 'SRI VALLINATRAJ METAL ALLOY (INDIA) PRIVATE LIMITED',
  address: 'NO 1 AND 2, ,SRI GANESH STREET, VANAGARAM ROAD, ATHIPET, AMBATTUR, ,CHENNAI, Chennai',
  city: 'CHENNAI',
  state: 'Tamil Nadu',
  pincode: '600058',
  gstin: '33ABBCS9235J1Z6',
};
