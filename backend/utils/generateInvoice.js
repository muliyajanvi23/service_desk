
const generateInvoiceNumber = () => {
    const date = new Date();

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    const randomNumber = Math.floor(1000 + Math.random() * 9000);

    const invoiceNumber = `INV-${year}${month}${day}-${randomNumber}`;

    return invoiceNumber;
};

module.exports = generateInvoiceNumber;
