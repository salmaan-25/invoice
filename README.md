# Invoice Generator

A professional credit note/invoice generator built with React, TypeScript, and Radix UI.

## Features

- ✨ Interactive form to collect invoice data
- 📋 Professional credit note template
- 🧮 Automatic GST calculation (18% - CGST 9% + SGST 9%)
- 🔢 Automatic amount to words conversion
- 🖨️ Print functionality
- 📥 PDF download support
- 📱 Responsive design
- 🎨 Beautiful UI with gradient backgrounds

## Fixed Information

The following details are fixed and can be modified in `src/App.tsx`:

- **Bill From** (Company Details): Company name, address, GSTIN, contact info
- **Bill To**: Client details
- **Footer**: Terms & conditions, signature section

## Variable Information

You can input the following for each invoice:

- Credit Note Number
- Credit Note Date
- Original Invoice Number
- Original Invoice Date
- Multiple items with description, HSN/SAC, quantity, and rate

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Tech Stack

- React 18
- TypeScript
- Vite
- Radix UI
- jsPDF (for PDF generation)
- html2canvas (for PDF generation)

## Customization

To customize the fixed company details and bill-to information:

1. Open `src/App.tsx`
2. Modify the `COMPANY_DETAILS` constant for your company information
3. Modify the `BILL_TO_DETAILS` constant for default client information

## Usage

1. Fill in the invoice details (Credit Note No, dates, etc.)
2. Add items/services with descriptions, HSN/SAC codes, quantities, and rates
3. Click "Generate Credit Note"
4. The invoice will be displayed with automatic GST calculations
5. Use the Print or Download PDF buttons to save the invoice

## License

MIT
