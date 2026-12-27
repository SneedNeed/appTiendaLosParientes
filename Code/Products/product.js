
class Product{
    constructor(name, price, type, options, priority = 0){
        this.name = name;//String
        this.price = price;//int
        this.type = type;//int 
        this.priority = priority; //int
        /*{
            0: Producto normal, un precio fijo y una cantidad de ellos
            1: Producto con precio fijo, pero tomado por una unidad que se debera describir
            2: Producto sin precio fijo, siempre se pedira el precio y no se pondra una cantidad determinada
        } */
        this.options = options ?? [];//String[]
        this.words = General.clearString(this.name).split(' ');
    }
    loadData(data){
        this.name = data.name;
        this.price = data.price;
        this.type = data.type;
        this.priority = data.priority ?? 0;
        this.options = data.options ?? [];
        this.words = General.clearString(this.name).split(' ') ?? [];
    }
    searchWord(wordToSearch){
        for(const word of this.words){
            if(word.toLowerCase().startsWith(wordToSearch.toLowerCase())){
                return true;
            }
        };
        return false;
    }
    searchOption(opt){
        for(const op of this.options){
            if(op.toLowerCase().startsWith(opt.toLowerCase()))
                return true;
        }
        return false;
    }
    toDict = ()=>{
        return {
            name: this.name,
            price: this.price,
            options:this.options
        }
    }
}