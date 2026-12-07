

const dateInput = document.querySelector('.date-filter');
const billContainer = document.querySelector('.bills-container');
const date = new Date();
const monthNames = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];


const getNumberFormat = number =>{
    return new Intl.NumberFormat('es-CO').format(number)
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


dateInput.value = `${actDay.y}-${getDateText(actDay.m)}-${getDateText(actDay.d)}`;

const appendBill = bill =>{
    const container = document.createElement('div');
    container.className = 'bill-container bill';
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
        <p class="bill-text totalPrice-text">${getMoneyFormat(bill.totalPrice)}</p>
    </div>`;
    billContainer.append(container);
}

console.log(DataSaver.getBills()[actDay.toString()]);
for(let i = 0; i < DataSaver.getBills()[actDay.toString()].length; i ++)
    appendBill(DataSaver.getBills()[actDay.toString()][i]);
