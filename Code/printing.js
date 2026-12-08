const printerIndicator = document.querySelector(".printer-conection");

const receiptPrinter = new PrinterClient({
  onStatusChange: (connected) => {
    printerIndicator.id = connected ? "Conection" : "NotConection";
  },
});

// Adapt this function to your own variable names
const readCurrentSale = () => ({
  client: "",
  items: billManager.products.map((entry) => ({
    name: entry.product.name,
    quantity: entry.amount,
    total: entry.totalPrice,
  })),
});

let isPrinting = false;

const printCurrentInvoice = async () => {
  if (isPrinting) return;
  isPrinting = true;

  try {
    await receiptPrinter.printInvoice(readCurrentSale());
  } catch (error) {
    alert(`No se pudo imprimir: ${error.message}`);
  } finally {
    isPrinting = false;
  }
};

document.addEventListener("keydown", (e) => {
  if (e.key !== "F11") return;
  e.preventDefault();
  if (!e.repeat) printCurrentInvoice();
});

receiptPrinter.start();
