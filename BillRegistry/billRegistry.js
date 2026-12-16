
'use strict'

const dateInput = document.querySelector('.date-filter');
const billsContainer = document.querySelector('.bills-container');
const date = new Date();
const monthNames = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const filterButtons = document.querySelectorAll('.filter-button');

const clientInputContainer = document.querySelector('.client-input-container');
const clientInput = document.querySelector('.client-input');

const numberPrompt = new NumberPrompt();

for(let i = 0; i < filterButtons.length; i ++){
    filterButtons[i].addEventListener('click', e=> changeFilter(i));
}

let loadedRegistry = [];

console.log(filterButtons);
let filter = -1;
/*{
    -1: Ningun filtro,
    0: Facturas pagadas,
    1: Pagados parcialmente,
    2: No pagados,
    3: Por cliente  
} */

const getNumberFormat = number =>{
    return new Intl.NumberFormat('es-CO').format(number)
}
const parseNumber = (text) => {
    try{
        const cleaned = text.replace(/[^\d,]/g, "").replace(",", ".");
        return parseFloat(cleaned) || 0;
    }catch(e){
        console.error(e.message);
        return 0;
    }
};
async function copyBill(selectorOElemento) {
    const elemento = typeof selectorOElemento === 'string' 
        ? document.querySelector(selectorOElemento) 
        : selectorOElemento;

    if (!elemento) {
        console.error("El elemento a capturar no existe en el DOM.");
        return;
    }

    try {
        const blobPromise = html2canvas(elemento, {
            scale: 2,
            backgroundColor: null,
            useCORS: true,   // <--- ¡Crucial para permitir imágenes externas/locales!
            allowTaint: true // <--- Evita que falle si algún recurso cruza políticas de seguridad
        }).then(canvas => {
            return new Promise((resolve, reject) => {
                canvas.toBlob(blob => {
                    if (blob) resolve(blob);
                    else reject(new Error("El canvas generó un blob vacío."));
                }, "image/png");
            });
        });

        const item = new ClipboardItem({ "image/png": blobPromise });
        await navigator.clipboard.write([item]);
        
        console.log("¡Imagen del recibo copiada con éxito!");

    } catch (error) {
        console.error("Ocurrió un error al intentar copiar la imagen:", error);
    }
}
const getMoneyFormat = money => {return `$ ${getNumberFormat(money)}`};

const getDateText = num =>{
    return num < 10 ? `0${num}` : num;
}
const actDay = {
    d:date.getDate(),
    m:date.getMonth() + 1,
    y:date.getFullYear(),
    toString(){
        return `${this.d}/${this.m}/${this.y}`
    }
};
const checkFilter = bill =>{
    if(filter == -1) return true;
    if(filter == 0 && bill.paid >= bill.totalPrice) return true;
    if(filter == 1 && (bill.paid > 0 && bill.paid < bill.totalPrice)) return true;
    if(filter == 2 && bill.paid == 0) return true;
    return false;
}
const getInputDate = ()=>{
    let dateText = dateInput.value.split('-');
    return `${parseNumber(dateText[2])}/${parseNumber(dateText[1])}/${parseNumber(dateText[0])}`;
}
const searchBillByClient = ()=>{
    if(filter == 3){
        const inputText = clientInput.value.toLowerCase();
        loadedRegistry.forEach(registry =>{
            console.log(registry);
            let active = (registry.bill.client != null) && 
                (registry.bill.client.name.toLowerCase().startsWith(inputText) || (registry.bill.client.searchName(inputText)));

            let emptySearcher = registry.bill.client == undefined;
            if(inputText == '')
                registry.ui.hidden = !emptySearcher;
            else
                registry.ui.hidden = !active;
        });
    }
}
const changeFilter = i =>{
    if(filter != i)
        filter = i;
    else
        filter = -1;

    clientInput.value = '';
    clientInputContainer.hidden = (filter != 3);

    for(let j = 0; j < filterButtons.length; j ++){
        filterButtons[j].id = (filter == j)? 'filterChosen' : null;
    }

    loadedRegistry.forEach(registry =>{
        registry.ui.hidden = !checkFilter(registry.bill);
    });

    if(filter == 3){
        clientInput.focus();
        searchBillByClient();
    }
}


dateInput.value = `${actDay.y}-${getDateText(actDay.m)}-${getDateText(actDay.d)}`;

const addBillPay = async (bill, target) =>{
    if(bill.totalPrice > bill.paid){
        console.log(target);
        let newPay = parseNumber(await numberPrompt.show(`Agregar pago (Total a Pagar: ${getNumberFormat(bill.totalPrice)}, Pagado: ${getNumberFormat(bill.paid)})`));

        const index = parseInt(target.classList[2]);
        console.log(getInputDate());
        console.log(index);
        console.log(newPay);
        DataSaver.SetBillPay(getInputDate(), index, newPay);
        bill.paid = newPay;

        if(newPay >= bill.totalPrice){
            target.id = 'paid';
        }else if(newPay > 0 && newPay < bill.totalPrice)
            target.id = 'partial-paid';
        
        target.querySelector(`.totalPrice-text`).textContent =
        `${getMoneyFormat(bill.totalPrice)} ${newPay > 0 ? ` |  Pagado: ${getMoneyFormat(newPay)}` : ''}`
    }
}
const setRegistryToEdit = (bill, index)=>{
    bill.index = index;
    DataSaver.setRegistryToEdit(bill);
}

const appendBill = (bill, index) =>{
    const container = document.createElement('div');
    container.addEventListener('click', ()=> addBillPay(bill, container));
    container.addEventListener('dblclick', ()=> copyBill(container));
    container.addEventListener('contextmenu', e=>{
        e.preventDefault();
        setRegistryToEdit(bill, index);
    })

    container.hidden = !checkFilter(bill);

    if(bill.paid == 0){
        container.id = 'not-paid';
    }else if(bill.paid > 0 && bill.paid < bill.totalPrice){
        container.id = 'partial-paid';
    }else
        container.id = 'paid';
    
    container.className = 'bill-container bill ' + index;
    container.innerHTML = 
                `<div class="bill-date-text">
                    <p class="bill-text">Venta iniciada el</p>
                    <p class="bill-text bill-date">${bill.date.d}/${monthNames[bill.date.m - 1]}/${bill.date.y}</p>
                    <p class="bill-text bill-time">${bill.time.format}</p>
                </div>
                <div class="bill-client-container">
                    <p class="bill-text">Cliente: </p>
                    <p class="bill-text bill-client">${bill.client ? bill.client.name : ''}</p>
                </div>
                <div class="bill-itemsAmount-container">
                    <p class="bill-text">CANTIDAD DE ITEMS: </p>
                    <p class="bill-text bill-items-amount">${bill.products.length}</p>
                </div>`;
    const registryContainer = document.createElement('div');
    registryContainer.className = 'products-registry-container';
    registryContainer.innerHTML += 
    `<div class="products-container-title-container">
        <p class="bill-text products-container-title">Producto</p>
        <p class="bill-text products-container-title">Cantidad</p>
        <p class="bill-text products-container-title">Valor</p>
    </div>`;
    container.append(registryContainer);
    const productsContainer = document.createElement('div');
    productsContainer.className = 'products-container';
    registryContainer.append(productsContainer);
    for(let i = 0; i < bill.products.length; i ++){
        registryContainer.innerHTML += 
        `<div class="product ${i}">
            <p class="bill-text product-name">${bill.products[i].productName}</p>
            <p class="bill-text product-amount" contenteditable="false">${bill.products[i].amount}</p>
            <p class="bill-text product-price" contenteditable="false">${getMoneyFormat(bill.products[i].totalPrice)}</p>
        </div>`
    }
    registryContainer.innerHTML += 
    `<div class="totalPrice-container">
        <p class="bill-text">TOTAL</p>
        <p class="bill-text totalPrice-text">${getMoneyFormat(bill.totalPrice)} ${bill.paid > 0 ? ` |  Pagado: ${getMoneyFormat(bill.paid)}` : ''}</p>
    </div>`;
    billsContainer.append(container);
    loadedRegistry.push({ui: container, bill: bill});
}


const loadBills = ()=>{
    billsContainer.innerHTML = '';
    loadedRegistry = [];
    try{
        if(DataSaver.getBills() && DataSaver.getBills()[getInputDate()]){
            for(let i = 0; i < DataSaver.getBills()[getInputDate()].length; i ++){

                const actBill = DataSaver.getBills()[getInputDate()][i];
                
                if(actBill.client){
                    const foundClient = actBill.client;
                    
                    actBill.client = new Client(foundClient.name, foundClient.exceptions)//new Client(foundClient.name, foundClient.exceptions);
                    //actBill.client.LoadClient(actBill.client);
                }

                appendBill(actBill, loadedRegistry.length);
            }
        }else
            billsContainer.innerHTML = `<h2>No se ha encontrado ninguna factura en la fecha ${getInputDate()}</h2>`

    }catch(error){
        billsContainer.innerHTML = `<h2>No se ha encontrado ninguna factura en la fecha ${getInputDate()}</h2>`
        console.error(error.message);
    }
}
loadBills();
window.addEventListener("storage", loadBills)

dateInput.addEventListener('input', loadBills);

clientInput.addEventListener('input', searchBillByClient)

