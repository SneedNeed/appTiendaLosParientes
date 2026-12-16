
class DataSaver{
    static contains = url =>{
        return localStorage.getItem(url) != null;
    }
    static hasProductsData = () =>{
        return this.contains('ProductsData');
    }
    static hasClientsData = ()=>{
        return this.contains('ClientsData');
    }
    static saveProductsData = products/*Product*/=>{
        localStorage.setItem('ProductsData', JSON.stringify(products));
    }
    static saveClientsData = clients /*Client*/=>
        localStorage.setItem('ClientsData', JSON.stringify(clients));


    static saveStringClientsData = string =>
        localStorage.setItem('ClientsData', string);

    static saveStringProductsData = string =>
        localStorage.setItem('ProductsData', string);
    


    static appendBill(bill){
        let registry;
        if(this.contains('BillRegistry')){
            registry = JSON.parse(localStorage.getItem('BillRegistry'));
        }else{
            registry = {};
        }
        const dateString = `${bill.date.d}/${bill.date.m}/${bill.date.y}`;
        if(dateString in registry){
            registry[dateString].push(bill);
        }else
            registry[dateString] = [bill];
        
        localStorage.setItem('BillRegistry', JSON.stringify(registry));
    }
    static SetBillPay(date, index, pay){
        const bills = this.getBills();
        bills[date][index].paid = pay;
        localStorage.setItem('BillRegistry', JSON.stringify(bills));
    }
    static getBills(){
        if(this.contains('BillRegistry')){
            return JSON.parse(localStorage.getItem('BillRegistry'));  
        }else{
            return {};
        }
    }
    static getProductsData = ()=>{
        const data = localStorage.getItem('ProductsData');
        const registredNames = new Set([]);
        let result = null;
        if(data){
            const arr = JSON.parse(data);
            result = [];
            for(let i = 0; i < arr.length; i ++){
                //if(!registredNames.has(arr[i].name)){
                    result.push(new Product());
                    result[i].loadData(arr[i]);
                    //registredNames.add(arr[i].name);
                //}
            }
            return result;
        }
        return result;
    }
    static setRegistryToEdit(dict){
        localStorage.setItem('RegistryToEdit', JSON.stringify(dict));
    }
    static deleteRegistryToEdit(){
        localStorage.removeItem('RegistryToEdit')
    }
    static containsRegistryToEdit(){
        return localStorage.getItem('RegistryToEdit') != null;
    }
    static getRegistryToEdit(){
        return JSON.parse(localStorage.getItem('RegistryToEdit'));
    }
    static getClientsData = ()=>{
        const data = localStorage.getItem('ClientsData');
        let result = null;
        if(data){
            const arr = JSON.parse(data);
            result = [];
            for(let i = 0; i < arr.length; i ++){
                result.push(new Client());
                result[i].loadData(arr[i]);
            }
            return result;
        }
        return data ? JSON.parse(data) : null;
    }
}