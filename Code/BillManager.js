class BillManager{
    products = [];//BillProduct[]
    chosenClient;
    billClient = document.querySelector(".bill-client");
    totalPriceText = document.querySelector(".totalPrice-text");
    productsContainer = document.querySelector(".products-container");
    totalPrice = 0;


    chosenRow;

    isEditing = false;
    edittingProduct;
    active = false;

    constructor(){

        this.active = true;
        this.products = [];
        this.total = 0;
        this.productsContainer.innerHTML = '';
        this.cash = 0;

        const date = new Date();
        this.date = {
            d: date.getDate(),
            m: date.getMonth() + 1,//Mes - 1
            y: date.getFullYear()
        };
        this.time = {
            h: date.getHours(),
            m: date.getMinutes(),
            s: date.getSeconds(),
            format: date.toLocaleTimeString("es-CO")
        };

        billDate.innerHTML = `${date.getDate()}/${monthNames[date.getMonth()]}/${date.getFullYear()}`;
        billTime.innerHTML = date.toLocaleTimeString("es-CO");
        billItemsAmount.textContent = 0;
        this.billClient.textContent = '';
        this.totalPriceText.textContent = getMoneyFormat(0);

        this.addBillToSum();
        /*this.productsContainer.addEventListener('click', e=>{
            const billProduct = e.target.closest('.product');
            
            if(billProduct){
                if(this.isEditing){
                    this.completeProductEdit();
                }
                this.chooseRow(this.products[billProduct.classList[1]]);
            }
        });*/
    }
    addBillToSum(){
        if(sumBillButton.checked){
            const billName = `Factura ${this.products.length + 1}`;
            const actBill = this.addProduct({
                name: billName,
                option: new Product(billName, 0, 2, [])
            });
            
            //this.startEditProductPrice(actBill, 1);
            actBill.ui.price.focus();
        }
    }
    finishBill(){
        this.active = false;
        if(this.chosenRow){
            this.completeProductEdit();
        }
        this.chooseRow(null);
        this.clearBillProducts();

        customBillButton.disabled = false;
        customBillButton.checked = false;

        sumBillButton.disabled = false;
        sumBillButton.checked = false;
    }
    chooseRow(row){
        clearSelectors();
        /*{
            product: billProduct,
            amount: 1,
            totalPrice: 0,
            ui: {father: product ,name : productName, amountText : productAmount, price : productPrice},
            index: this.products.length
        };*/
        if(this.chosenRow)
            this.chosenRow.ui.father.removeAttribute('id');
        if(this.chosenRow != row && row != null){
            this.chosenRow = row;
            this.chosenRow.ui.father.id = 'option-chosen';
        }else
            this.chosenRow = null;
        
        activeDeleteButton(this.chosenRow);
        
        if(sumBillButton.checked)
            activeEditButton(false);
        else
            activeEditButton(this.chosenRow);
    }
    deleteChosenRow(){
        if(this.chosenRow){
            if(this.isEditing){
                this.edittingProduct = null;
                this.isEditing = false;
            }
            this.chosenRow.ui.father.remove();
            this.products.splice(this.chosenRow.index, 1);
        }
        this.chooseRow(null);

        for(let i = 0; i < this.products.length; i ++){
            this.products[i].ui.father.classList = `product ${i}`;
            this.products[i].index = i;
            if(sumBillButton.checked){
                const billName = `Factura ${i + 1}`;
                this.products[i].name = billName;
                this.products[i].product.name = billName;
                this.products[i].ui.name.textContent = billName;
            }
        }
        
        this.updateTotalPriceText();
        this.updateProductsCount();
        
        if(sumBillButton.checked && this.active){
            const last = this.products[this.products.length - 1];
            if(last && last.totalPrice <= 0)
                this.startEditProductPrice(last, 1);
            else
                this.addBillToSum();
        }else
            productSearcher.focus();
    }
    clearBillProducts(){
        [...this.products].forEach(product =>{
            if(product.totalPrice <= 0){
                this.chooseRow(product);
                this.deleteChosenRow();
            }
        })
    }
    chooseClient(client){
        this.chosenClient = client;
        this.billClient.innerHTML = client.name;

        this.updatePriceByClient();
    }
    updateProductsCount(){
        billItemsAmount.textContent = this.products.length;
    }
    updatePriceByClient(){
        if(this.chosenClient){
            this.products.forEach(product =>{
                const newPrice = this.chosenClient.checkException(product.product.name);
                if(newPrice > 0){
                    product.product.price = newPrice;
                    product.totalPrice = product.product.price * product.amount;
                    product.ui.price.textContent = getMoneyFormat(product.totalPrice);
                }
            })
        }
        this.updateTotalPriceText();
    }
    addProduct(billProduct){
        /*{
            name : option.name,
            option : option.ref
        }*/
        const product = document.createElement('div');
        product.className = `product ${this.products.length}`;

        const productName = document.createElement('p');
        productName.className = 'bill-text product-name';
        productName.textContent = billProduct.name;

        const productAmount = document.createElement('p');
        productAmount.className = 'bill-text product-amount';
        productAmount.innerHTML = '';

        if(this.chosenClient){
            const clientPrice = this.chosenClient.checkException(billProduct.option.name);
            if(clientPrice > 0)
                billProduct.option.price = clientPrice;
        }

        const productPrice = document.createElement('p');
        productPrice.className = 'bill-text product-price';
        productPrice.textContent = `$ ${getNumberFormat(billProduct.option.price)}`;

        product.append(productName, productAmount, productPrice);

        this.productsContainer.append(product);

        const actProduct = {
            name: billProduct.name,
            product: new Product(billProduct.option.name, billProduct.option.price, billProduct.option.type, billProduct.option.options),
            productRef: billProduct.option,
            amount: 1,
            totalPrice: 0,
            ui: {father: product ,name : productName, amountText : productAmount, price : productPrice},
            index: this.products.length
        };

        actProduct.ui.father.addEventListener('click', ()=> this.chooseRow(actProduct));

        this.products.push(actProduct);
        this.chooseRow(actProduct);
        //product.addEventListener('dblclick', e=>{e.preventDefault(); this.startEditProductPrice(actProduct, 1)});

        if(customBillButton.checked){
            actProduct.ui.price.textContent = '';
            this.startEditProductPrice(actProduct, 1);
        }else{
            if(billProduct.option.type != 2){
                if(billProduct.option.price == 0){
                    actProduct.ui.price.textContent = '';
                    this.startEditProductPrice(actProduct, 1);    
                }else
                    this.startEditProductPrice(actProduct, 0);
            }else if(billProduct.option.type == 2){
                actProduct.ui.price.textContent = ''
                this.startEditProductPrice(actProduct, 1);
            }
        }

        this.updateProductsCount();
        return actProduct;

    }
    updateTotalPriceText(){
        this.totalPrice = 0;
        
        this.products.forEach(product => this.totalPrice += product.totalPrice)
        this.totalPriceText.textContent = `$ ${getNumberFormat(this.totalPrice)}`;
    }
    startEditProductPrice(product, editType){//0: Editar cantidad, 1: Editar precio
        this.lastEditType = editType;
        if(this.isEditing)
            this.completeProductEdit();
        if(!this.isEditing){
            if(editType == 0){
                product.ui.amountText.textContent = '';
                product.ui.amountText.contentEditable = true;
                product.ui.amountText.focus();
            }else if(editType == 1){
                product.ui.price.textContent = '';/*product.product.type == 2 ?
                getMoneyFormat(0) : getMoneyFormat(product.product.price);*/
                product.ui.price.contentEditable = true;
                product.ui.price.focus();
            }
            //product.ui.price.textContent = product.product.price;
            
            this.isEditing = true;
            this.edittingProduct = product;

            product.ui.price.addEventListener('input', e=> this.formatPriceInput(e.target));
        }
    }
    formatPriceInput = (element) => {
        const selection = window.getSelection();
        const range = selection.getRangeAt(0).cloneRange();
        range.setStart(element, 0);

        const digitsBeforeCursor = range.toString().replace(/\D/g, "").length;
        const digits = element.textContent.replace(/\D/g, "");

        element.textContent = digits ? `$ ${Number(digits).toLocaleString("es-CO")}` : "";
        if (!element.firstChild) return;

        const text = element.textContent;
        let position = digits ? 2 : 0;
        let count = 0;
        while (position < text.length && count < digitsBeforeCursor) {
            if (/\d/.test(text[position])) count++;
            position++;
        }

        selection.collapse(element.firstChild, position);
    };

    async completeProductEdit(){
        if(this.isEditing){
            this.edittingProduct.ui.price.removeEventListener('input', this.updateNumberFormat);
            let amount = parseNumber(this.edittingProduct.ui.amountText.textContent);
            amount = (amount > 0) ? amount : 1;

            this.edittingProduct.amount = amount;

            const newPrice = parseNumber(this.edittingProduct.ui.price.textContent);
            if(customBillButton.checked){
                console.log(this.edittingProduct);
                this.edittingProduct.product.price = newPrice;
            }else if(this.edittingProduct.product.price != newPrice && this.lastEditType == 1){
                const question = 
                `¿Cambiar el precio de ${this.edittingProduct.product.name} a ${newPrice}?`;
                
                const clientOption = this.chosenClient ? `2: Precio especial para cliente` : null;
                
                if(this.edittingProduct.product.price == 0){
                    this.edittingProduct.product.price = newPrice;
                    if(this.edittingProduct.product.type != 2){
                        this.edittingProduct.productRef.price = newPrice;
                        DataSaver.saveProductsData(pSearcher.products);
                    }
                }else if(this.edittingProduct.product.type != 2){
                    this.edittingProduct.product.price = newPrice;
                    
                    switch(await optionPrompt.show(question, 'Cambio Temporal', 'Cambio Permanente', clientOption)){
                        case 1:
                            this.edittingProduct.productRef.price = newPrice;
                            DataSaver.saveProductsData(pSearcher.products);
                            break;
                        case 2:
                            if(this.chosenClient){
                                this.chosenClient.addException(this.edittingProduct.product.name, newPrice);
                                DataSaver.saveClientsData(cSearcher.clients);
                            }
                            break;

                    }
                }else if(this.edittingProduct.product.type == 2){
                    this.edittingProduct.product.price = newPrice;
                }

            }

            this.edittingProduct.totalPrice = amount * this.edittingProduct.product.price;


            this.edittingProduct.ui.price.textContent = `$ ${getNumberFormat(this.edittingProduct.totalPrice)}`;

            this.edittingProduct.ui.amountText.textContent = amount;
            this.edittingProduct.ui.amountText.contentEditable = false;
            
            this.edittingProduct.ui.price.contentEditable = false;


            this.isEditing = false;

            this.updateTotalPriceText();

            if(this.edittingProduct.product.price == 0 && this.lastEditType == 0){
                this.edittingProduct.ui.price.textContent = '';
                this.startEditProductPrice(this.edittingProduct, 1);
            }else{
                this.chooseRow(null);
                productSearcher.focus();
                
                if(sumBillButton.checked && this.active)
                    this.addBillToSum();
            }
        }

    }
    getProductsDict(){
        let result = [];
        this.products.forEach(product=>{
            result.push({
                productName: product.name,
                singularPrice: product.product.price,
                amount: product.amount,
                totalPrice: product.totalPrice
            });
        })
        return result;

    }
    toDict(){
        return {
            date: this.date,
            time: this.time,
            client: this.chosenClient,
            products: this.getProductsDict(),
            totalPrice: this.totalPrice,
            paid : 0,
            isPaid(){
                return paid >= this.totalPrice;
            }
        }
    }
}