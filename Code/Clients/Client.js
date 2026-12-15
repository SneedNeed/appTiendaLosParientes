class Client{
    constructor(name, exceptions){
        this.name = name;
        this.exceptions = exceptions;
        this.nameKeys = General.clearString(name).split(' ');
    }
    loadData(data){
        this.name = data.name;
        this.exceptions = data.exceptions;
        this.nameKeys = General.clearString(data.name).split(' ');
    }
    addException = (product, price)=>{
        this.exceptions[product.toLowerCase()] = price;
    }
    checkException = productName=>{
        const name = productName.toLowerCase();
        return (name in this.exceptions) ?  
            this.exceptions[name] : -1; 
    }
    searchName = (name) =>{
        if(name == null) return false;
        for(const nameKey of this.nameKeys){
            if(nameKey.toLowerCase().startsWith(name.toLowerCase())){
                return true;
            }
        }
        return false;
    }
    toDict = ()=>{
        return {
            name:this.name,
            exceptions:this.exceptions
        };
    }

}