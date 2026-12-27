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

const customBillButton = document.querySelector('.customBillButton');
const sumBillButton = document.querySelector('.billSumButton');

//Buttons
const startBillButton = document.querySelector('.start-button');
const endBillButton = document.querySelector('.finish-button');
const editBillButton = document.querySelector('.editBill-button');

const editButton = document.querySelector('.edit-button');
const editPriceButton = document.querySelector('.editPrice-button');
const deleteButton = document.querySelector('.delete-button');

const cancelButton = document.querySelector('.cancel-button');
const copyBillButton = document.querySelector('.copy-button');
const printBillButton = document.querySelector('.print-button');
const cashDrawerButton = document.querySelector('.openCashDrawer');

const billContainer = document.querySelector('.bill-container');



//Buttons

const activeEditButton = active =>{
    editButton.disabled = !active; 
    editPriceButton.disabled = !active;
    
    editButton.hidden = !active;
    editPriceButton.hidden = !active;
};

const activeDeleteButton = active => {
    deleteButton.disabled = !active;
    deleteButton.hidden = !active;

};
const activeStartSaleButton = active =>{
    startBillButton.disabled = !active;
    startBillButton.hidden = !active;

};

const activeFinishSaleButton = active =>{
    endBillButton.disabled = !active
    endBillButton.hidden = !active;
}
const activeCopyBillButton = active =>{
    copyBillButton.disabled = !active;
    copyBillButton.hidden = !active;
};
const activeEditBillButton = active =>{
    editBillButton.disabled = !active;
    editBillButton.hidden = !active;
}

const activeProductSearcher = active =>{
    productSearcher.disabled = !active;
}
const activeClientSearcher = active =>{
    clientSearcher.disabled = !active;
}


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
const optionPrompt = new OptionPrompt();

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
    if(chosenOption.ui)
        chosenOption.ui.removeAttribute('id');
    if(option){
        General.capitalize(option.name)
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
    let index = 0;
    products.forEach(product => {
        if(product.options.length == 0){
            const op = {
                name: product.name,
                ref: product, 
                ui: addFoundObject(product.name, 'possibleProduct possibleOption', productSelecter)
            };
            /*{
                name : option.name,
                option : option.ref,
                ui : option.ui,
                index : index,
            }*/
            op.ui.addEventListener('click', ()=>
                chooseProduct({
                    name: op.name, 
                    option: op.ref, 
                    ui: op.ui, 
                    index: index
                })
            );

            foundProducts.push(op);
        }else{
            product.options.forEach(option =>{
                    const op = {
                        name: `${product.name} (${option})`,
                        ref: product, 
                        ui: addFoundObject(`${product.name} (${option})`, 'possibleProduct possibleOption', productSelecter)
                    };
                    op.ui.addEventListener('click', ()=>
                        chooseProduct({
                            name: op.name, 
                            option: op.ref, 
                            ui: op.ui, 
                            index: index
                        })
                    );
                    foundProducts.push(op)
                }
            );
        }
        index ++;
        
    });
    if(!pSearcher.containsName(productSearcher.value)){
        const product = new Product(productSearcher.value, 0, 0, []);
        const option = {
            name: productSearcher.value,
            ref: product,
            ui: addFoundObject(`Crear Producto "${productSearcher.value}"`, 'possibleProduct possibleOption', productSelecter)
        }
        option.ui.addEventListener('click', ()=>
            chooseProduct({
                name: option.name, 
                option: option.ref, 
                ui: option.ui, 
                index: index
            })
            
        );
        foundProducts.push(option);
    }

};

let foundClients = []//Client
const showFoundClients = clients =>{
    foundClients = [];
    let index = 0;
    clients.forEach(client => {
        const option = {
            name: client.name,
            ref: client,
            ui: addFoundObject(client.name, 'possibleProduct possibleOption', clientSelecter)
        }
        option.ui.addEventListener('click', ()=>
            chooseClient({
                name: option.name, 
                option: option.ref, 
                ui: option.ui, 
                index: index
            })
        );
        foundClients.push(option);
        index ++;
    });

    if(foundClients.length == 0){
        const client = new Client(clientSearcher.value, {});
        const option = {
            name: clientSearcher.value,
            ref: client,
            ui: addFoundObject(`Crear Cliente "${clientSearcher.value}"`, 'possibleProduct possibleOption', clientSelecter)
        }
        option.ui.addEventListener('click', ()=>
            chooseClient({
                name: option.name, 
                option: option.ref, 
                ui: option.ui, 
                index: index
            })
        );
        foundClients.push(option);
    }
}
const updateSaleNumByDate = ()=>{
    let bills = DataSaver.getBills();
    const actDateString = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
    if(actDateString in bills){
        saleNum = bills[actDateString].length;
    }
    billId.textContent = saleNum;
    return saleNum;
}

const startNewSell = saveLastBill=>{
    //if(billManager == null || !billManager.active){
        sumBillButton.disabled = true;
        customBillButton.disabled = true;
        activeEditBillButton(false);
        
        if(saveLastBill && billManager != null && billManager.totalPrice > 0){
            DataSaver.appendBill(billManager.toDict());
        }


        billId.textContent = updateSaleNumByDate() + 1;
        billManager = new BillManager();

        extraContainer.hidden = true;
        activeStartSaleButton(false);
        activeFinishSaleButton(true);
        activeCopyBillButton(false);
        
        activeProductSearcher(true);
        activeClientSearcher(true);

        if(!sumBillButton.checked)
            productSearcher.focus();

    //}

}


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
    if(DataSaver.containsRegistryToEdit())
        DataSaver.deleteRegistryToEdit();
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

productSearcher.addEventListener('input', e => onInputChanged(productSearcher, 0));
clientSearcher.addEventListener('input', e => onInputChanged(clientSearcher, 1));


const getMoneyFormat = money => {return `$ ${getNumberFormat(money)}`};

copyBillButton.addEventListener('click', e => copyBill(billContainer));
startBillButton.addEventListener('click', ()=> {
    if(billManager == null || !billManager.active) 
        startNewSell(true);
});
editButton.addEventListener('click', ()=>{
    if(billManager && billManager.chosenRow)
        billManager.startEditProductPrice(billManager.chosenRow, 0);
});
editPriceButton.addEventListener('click', ()=>{
    if(billManager && billManager.chosenRow)
        billManager.startEditProductPrice(billManager.chosenRow, 1);
})
deleteButton.addEventListener('click', ()=> billManager.deleteChosenRow());

endBillButton.addEventListener('click', finishBill);

editBillButton.addEventListener('click', editBill);

printBillButton.addEventListener('click', e=>{
    if (!e.repeat) printCurrentInvoice();
});
const chooseProduct = chosenOption =>{
    /*{
        name : option.name,
        option : option.ref,
        ui : option.ui,
        index : index,
    }*/
    const newProduct = billManager.addProduct(chosenOption);
    
    if(!pSearcher.containsName(newProduct.product.name)){
        pSearcher.products.push(newProduct.product);
        DataSaver.saveProductsData(pSearcher.products);
    }
    clearSelectors();
}
const chooseClient = chosenOption =>{
    if(chosenOption.ui.textContent.startsWith('Crear ')){
        cSearcher.clients.push(chosenOption.option);
        DataSaver.saveClientsData(cSearcher.clients);
    }
    console.log(chosenOption.option);
    billManager.chooseClient(chosenOption.option);
    clearSelectors();
    productSearcher.focus();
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
const openCashDrawer = e =>{
    try{
        if(!e.repeat) receiptPrinter.openCashDrawer();
    }catch(error){
        console.error(error.message);
    }
}
customBillButton.addEventListener('change', e=>{
    if(e.target.checked)
        sumBillButton.checked = !e.target.checked;
    //if(billManager){
    //    billManager.customBill = e.target.checked;
    //}
    productSearcher.focus();
})
sumBillButton.addEventListener('change', e=>{
    //sumBills = e.target.checked;
    if(e.target.checked)
        customBillButton.checked = !e.target.checked;
})
cashDrawerButton.addEventListener('click', e => openCashDrawer(e));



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
        case 'F3':
            e.preventDefault();
            if(billManager == null || !billManager.active)
                startNewSell(true);
            break;
        case 'F4':
            e.preventDefault();
            if(billManager && billManager.chosenRow)
                billManager.startEditProductPrice(billManager.chosenRow, 1);
            break;
        case 'F5':
            e.preventDefault();
            finishBill();
            break;
        case 'F6':
            e.preventDefault();
            editBill();
            break;
        case 'F7':
            e.preventDefault();
            billManager.deleteChosenRow();
            break;
        case 'F11':
            e.preventDefault();
            if (!e.repeat) printCurrentInvoice();
            break;
        case 'F12':
            e.preventDefault();
            openCashDrawer(e);
            break;
        case 'Enter':
            e.preventDefault();
            if(billManager.isEditing){
                billManager.completeProductEdit();
            }
            else if(chosenOption.index >= 0){
                if(actAction == 0){
                    chooseProduct(chosenOption);
                }else if(actAction == 1){
                    chooseClient(chosenOption);
                }
            }
            break;
    }
});
productSearcher.addEventListener('click', clearSelectors);
clientSearcher.addEventListener('click', clearSelectors);

window.addEventListener("storage", e =>{
    if(DataSaver.containsRegistryToEdit()){
        const registry = DataSaver.getRegistryToEdit();
        
        startNewSell(false);
        if(registry.client){
            const adaptedClient = new Client(registry.client.name, registry.client.exceptions);
            registry.client = adaptedClient;
            billManager.chooseClient(registry.client);
        }

        registry.products.forEach(product =>{
            const adaptedProduct = new Product(product.productName, product.singularPrice, 2, []);
            const actProduct = billManager.addProduct({
                name: product.productName,
                option: adaptedProduct
            });
            
            actProduct.ui.amountText.textContent = product.amount;
            actProduct.ui.price.textContent = actProduct.product.price;
            billManager.completeProductEdit();
        })
        DataSaver.deleteRegistryToEdit();
    }

    if(e.key !== "ProductsData" || !e.newValue) return;

    pSearcher.products = General.mergeSortByNameLength(DataSaver.getProductsData());
    pSearcher.updateNames();
});

activeStartSaleButton(true);
activeFinishSaleButton(false);
activeEditBillButton(false);

activeEditButton(false);
activeDeleteButton(false);
activeCopyBillButton(false);

activeProductSearcher(false);
activeClientSearcher(false);

updateSaleNumByDate();
