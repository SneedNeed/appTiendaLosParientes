
/*export */class Product{
    constructor(name, price, type, options, unit = ""){
        this.name = name;//String
        this.price = price;//int
        this.type = type;//int 
        this.unit = unit, //string
        /*{
            0: Producto normal, un precio fijo y una cantidad de ellos
            1: Producto con precio fijo, pero tomado por una unidad que se debera describir
            2: Producto sin precio fijo, siempre se pedira el precio y no se pondra una cantidad determinada
        } */
        this.options = options;//String[]
    }
    loadData(data){
        this.name = data.name;
        this.price = data.price;
        this.type = data.type;
        this.unit = data.unit;
        this.options = data.options;
    }
    toDict = ()=>{
        return {
            name: this.name,
            price: this.price,
            options:this.options
        }
    }
}