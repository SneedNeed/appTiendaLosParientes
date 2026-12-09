'use strict'

//import {Product} from "./Products/product.js";
//Vars
const productSearcher = document.querySelector(".inputProduct");
const productSelecter = document.querySelector(".possibleProducts-container");

const clientSearcher = document.querySelector(".inputClient");
const clientSelecter = document.querySelector(".possibleClient-container");

const billDate = document.querySelector(".bill-date");
const billTime = document.querySelector(".bill-time");
const billId = document.querySelector(".bill-id");
const billItemsAmount = document.querySelector(".bill-items-amount");

const extraContainer = document.querySelector('.extra-container');
const cashText = document.querySelector('.cash-text');
const changeText = document.querySelector('.change-text');


//Buttons
const startBillButton = document.querySelector('.start-button');
const endBillButton = document.querySelector('.finish-button');
const editBillButton = document.querySelector('.editBill-button');

const editButton = document.querySelector('.edit-button');
const deleteButton = document.querySelector('.delete-button');

const cancelButton = document.querySelector('.cancel-button');
const copyBillButton = document.querySelector('.copy-button');
const printBillButton = document.querySelector('.print-button');

const billContainer = document.querySelector('.bill-container');



//Buttons

const activeEditButton = active => editButton.disabled = !active;
const activeDeleteButton = active => deleteButton.disabled = !active;
const activeStartSaleButton = active => startBillButton.disabled = !active;
const activeFinishSaleButton = active => endBillButton.disabled = !active;
const activeCopyBillButton = active => copyBillButton.disabled = !active;
const activeEditBillButton = active => editBillButton.disabled = !active;

const activeProductSearcher = active => productSearcher.disabled = !active;
const activeClientSearcher = active => clientSearcher.disabled = !active;


const date = new Date();
const monthNames = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

let billManager;

let products;
let clients;

const pSearcher = new ProductSearcher();
const cSearcher = new ClientSearcher();

let billActive = false;

let saleNum = 0;

const numberPrompt = new NumberPrompt();

const addFoundObject = (content, className, father) =>{
    const p = document.createElement('p');
    p.className = className;
    p.textContent = content;
    father.append(p);

    return p;
}
const parseNumber = (text) => {
    try{
        const cleaned = text.replace(/[^\d,]/g, "").replace(",", ".");
        return parseFloat(cleaned) || 0;
    }catch(error){
        if(error instanceof TypeError){
            console.error(error.message);
        }
        console.error(error.message)
        return 0;
    }
};
const getNumberFormat = number =>{
    return new Intl.NumberFormat('es-CO').format(number)
}
let actAction = 0; 
/*{
    0: product,
    1: client,
    2: producto de factura
} */

let chosenOption = {
    option: null,
    ui: null,
    index: -1
}
let chosenClient;
const chooseNextOption = (i/*+1 || -1 */, type/*0:Product, 1:Client*/)=>{
    const limit = (type == 0) ? foundProducts.length : foundClients.length;

    if((chosenOption.index + i) >= 0 && (chosenOption.index + i) < limit){
        let actIndex = chosenOption.index + i;
        if(type == 0)
            chooseOption(foundProducts[actIndex], actIndex);
        else if(type == 1)
            chooseOption(foundClients[actIndex], actIndex);
    }
};

const chooseOption = (option, index)=>{
    console.log(option);
    if(chosenOption.ui)
        chosenOption.ui.removeAttribute('id');
    if(option){
        chosenOption = {
            name : option.name,
            option : option.ref,
            ui : option.ui,
            index : index,
        }

        if(index >= 0){
            option.ui.id = 'option-chosen';
        }
    }else
        chosenOption = {
            name: null,
            option: null,
            ui: null,
            index: -1
        };
}

let foundProducts = [];//FoundProduct[]
const showFoundProducts = products =>{
    foundProducts = [];
    products.forEach(product => {
        if(product.options.length == 0)
            foundProducts.push({
                name: product.name,
                ref: product, 
                ui: addFoundObject(product.name, 'possibleProduct possibleOption', productSelecter)
            });
        else
            product.options.forEach(option =>
                foundProducts.push({
                    name: `${product.name} (${option})`,
                    ref: product, 
                    ui: addFoundObject(`${product.name} (${option})`, 'possibleProduct possibleOption', productSelecter)
                }));
    });
    if(foundProducts.length == 0){
        const product = new Product(productSearcher.value, 0, 0, []);
        foundProducts.push({
            ref: product,
            ui: addFoundObject(`Crear Producto "${productSearcher.value}"`, 'possibleProduct possibleOption', productSelecter)
        });
    }
    console.log(foundProducts);

};

let foundClients = []//Client
const showFoundClients = clients =>{
    foundClients = [];
    clients.forEach(client => {
        foundClients.push({
            ref: client,
            ui: addFoundObject(client.name, 'possibleProduct possibleOption', clientSelecter)
        });
    });

    if(foundClients.length == 0){
        const client = new Client(clientSearcher.value, {});
        foundClients.push({
            ref: client,
            ui: addFoundObject(`Crear Cliente "${clientSearcher.value}"`, 'possibleProduct possibleOption', clientSelecter)
        });
    }
}

const startNewSell = ()=>{
    if(billManager == null || !billManager.active){
        activeEditBillButton(false);
        if(billManager != null){
            DataSaver.appendBill(billManager.toDict());
        }

        billId.textContent = ++saleNum;
        billManager = new BillManager();

        extraContainer.hidden = true;
        activeStartSaleButton(false);
        activeFinishSaleButton(true);
        activeCopyBillButton(false);
        
        activeProductSearcher(true);
        activeClientSearcher(true);

        productSearcher.focus();

    }

}
const printReceipt = () => {
    const printArea = document.createElement("div");
    printArea.id = "print-area";
    printArea.append(document.querySelector(".bill-container").cloneNode(true));
    document.body.append(printArea);

    window.print();
    printArea.remove();
};


const onInputChanged = (input, type /*0:Product, 1:Client*/) =>{
    if(type == 0){
        productSelecter.innerHTML = '';
        if(input.value.length > 0){
            showFoundProducts(pSearcher.searchProduct(input.value));
            actAction = 0;
            
            chooseOption(foundProducts[0], 0);
        }
    }else{
        clientSelecter.innerHTML = '';
        if(input.value.length > 0){
            showFoundClients(cSearcher.searchClient(input.value));
            actAction = 1;

            chooseOption(foundClients[0], 0);
        }
    }

};
async function copyBill(selectorOElemento) {
    chooseOption(null, -1);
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
const clearSelectors = ()=>{
    productSelecter.innerHTML = '';
    productSearcher.value = '';
    clientSelecter.innerHTML = '';
    clientSearcher.value = '';
    foundProducts = [];
    foundClients = [];

    chooseOption(null, -1);
}

const finishBill = async ()=>{
    if(billManager != null && billManager.active){
        activeEditBillButton(true);
        billManager.finishBill();

        activeDeleteButton(false);
        activeStartSaleButton(true);
        activeFinishSaleButton(false);
        activeEditButton(false);
        activeCopyBillButton(true);

        activeClientSearcher(false);
        activeProductSearcher(false);

        let loopCondition;
        do{
            let answer = await numberPrompt.show(`¿Cuanto va a pagar en efectivo? (Total a pagar: ${getMoneyFormat(billManager.totalPrice)})`);
            console.log(answer);
            billManager.cash = parseNumber(answer);
            loopCondition = billManager.cash >= billManager.totalPrice || billManager.cash == 0;
        } while(!loopCondition);

        if(billManager.cash > 0){
            if(billManager.cash <= 1000)
                billManager.cash *= 1000;

            cashText.textContent = `Billete para pago: ${getMoneyFormat(billManager.cash)}`;
            changeText.textContent = `Vuelto: ${getMoneyFormat(Math.abs(billManager.cash - billManager.totalPrice))}`;

            extraContainer.hidden = false;
        }
            
    }
}
const editBill = ()=>{
    if(billManager && !billManager.active){
        billManager.active = true;
        extraContainer.hidden = true;

        activeClientSearcher(true);
        activeProductSearcher(true);
        
        activeFinishSaleButton(true);
        activeStartSaleButton(false);
        activeEditBillButton(false);

        productSearcher.focus();
    }
}
productSearcher.addEventListener('blur', clearSelectors);
clientSearcher.addEventListener('blur', clearSelectors);

productSearcher.addEventListener('input', e => onInputChanged(productSearcher, 0));
clientSearcher.addEventListener('input', e => onInputChanged(clientSearcher, 1));


const getMoneyFormat = money => {return `$ ${getNumberFormat(money)}`};

copyBillButton.addEventListener('click', e => copyBill(billContainer));
startBillButton.addEventListener('click', startNewSell);
editButton.addEventListener('click', ()=>{
    if(billManager && billManager.chosenRow)
        billManager.startEditProductPrice(billManager.chosenRow, 0);
});
deleteButton.addEventListener('click', ()=> billManager.deleteChosenRow());

endBillButton.addEventListener('click', finishBill);

editBillButton.addEventListener('click', editBill);

printBillButton.addEventListener('click', e=>{
    if (!e.repeat) printCurrentInvoice();
});


addEventListener('keydown', e=>{
    switch(e.key){
        case 'ArrowDown':
            e.preventDefault();
            if(!billManager.isEditing)
                chooseNextOption(1, actAction);
            break;
        case 'ArrowUp':
            e.preventDefault();
            if(!billManager.isEditing)
                chooseNextOption(-1,actAction);
            break;
        case 'F1':
            e.preventDefault();
            copyBill(billContainer);
            break;
        case 'F2':
            e.preventDefault();
            if(billManager && billManager.chosenRow)
                billManager.startEditProductPrice(billManager.chosenRow, 0);
            break;
        case 'F5':
            e.preventDefault();
            finishBill();
            break;
        case 'F6':
            e.preventDefault();
            editBill();
            break;
        case 'F3':
            e.preventDefault();
            startNewSell();
            break;
        case 'F7':
            e.preventDefault();
            billManager.deleteChosenRow();
            break;
        case 'F11':
            e.preventDefault();
            if (!e.repeat) printCurrentInvoice();
            break;
        case 'Enter':
            e.preventDefault();
            if(billManager.isEditing){
                billManager.completeProductEdit();
            }
            else if(chosenOption.index >= 0){
                if(actAction == 0){
                    console.log(chosenOption.option);
                    const newProduct = billManager.addProduct(chosenOption);

                    if(newProduct.product.price == 0){
                        pSearcher.products.push(newProduct.product);
                        DataSaver.saveProductsData(pSearcher.products);
                    }
                    clearSelectors();
                }else if(actAction == 1){
                    console.log()
                    if(chosenOption.ui.textContent.startsWith('Crear ')){
                        cSearcher.clients.push(chosenOption.option);
                        DataSaver.saveClientsData(cSearcher.clients);
                    }
                    billManager.chooseClient(chosenOption.option);
                    clearSelectors();
                    productSearcher.focus();
                }
            }
            break;
    }
});

activeStartSaleButton(true);
activeFinishSaleButton(false);
activeEditBillButton(false);

activeEditButton(false);
activeDeleteButton(false);
activeCopyBillButton(false);

activeProductSearcher(false);
activeClientSearcher(false);
