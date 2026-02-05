export const numberToWords = (num: number): string => {
  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen'
  ];

  const tens = [
    '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'
  ];

  const scales = ['', 'Thousand', 'Lakh', 'Crore'];

  if (num === 0) return 'Zero';

  const convertTwoDigits = (n: number): string => {
    if (n < 20) return ones[n];
    const digit1 = Math.floor(n / 10);
    const digit2 = n % 10;
    return tens[digit1] + (digit2 ? ' ' + ones[digit2] : '');
  };

  const convertThreeDigits = (n: number): string => {
    const hundred = Math.floor(n / 100);
    const remainder = n % 100;
    let result = '';
    if (hundred > 0) {
      result = ones[hundred] + ' Hundred';
      if (remainder > 0) result += ' ';
    }
    if (remainder > 0) {
      result += convertTwoDigits(remainder);
    }
    return result;
  };

  const numStr = Math.floor(num).toString();
  const len = numStr.length;
  
  let result = '';
  
  // Handle crores (10,000,000+)
  if (len > 7) {
    const crores = parseInt(numStr.slice(0, len - 7));
    result += convertThreeDigits(crores) + ' Crore ';
  }
  
  // Handle lakhs (100,000+)
  if (len > 5) {
    const lakhs = parseInt(numStr.slice(Math.max(0, len - 7), len - 5));
    if (lakhs > 0) result += convertTwoDigits(lakhs) + ' Lakh ';
  }
  
  // Handle thousands
  if (len > 3) {
    const thousands = parseInt(numStr.slice(Math.max(0, len - 5), len - 3));
    if (thousands > 0) result += convertTwoDigits(thousands) + ' Thousand ';
  }
  
  // Handle hundreds
  const hundreds = parseInt(numStr.slice(-3));
  if (hundreds > 0) result += convertThreeDigits(hundreds);

  // Handle decimal part (paise)
  const decimal = Math.round((num - Math.floor(num)) * 100);
  if (decimal > 0) {
    result += ' and ' + convertTwoDigits(decimal) + ' Paise';
  }

  return result.trim() + ' Only';
};

export const calculateGST = (amount: number, gstRate: number = 18): { cgst: number; sgst: number; total: number } => {
  const gstAmount = (amount * gstRate) / 100;
  const cgst = gstAmount / 2;
  const sgst = gstAmount / 2;
  const total = amount + gstAmount;
  
  return {
    cgst: parseFloat(cgst.toFixed(2)),
    sgst: parseFloat(sgst.toFixed(2)),
    total: parseFloat(total.toFixed(2))
  };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(amount);
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(date);
};
