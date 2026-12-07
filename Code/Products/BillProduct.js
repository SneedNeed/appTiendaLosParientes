class BillProduct{
    totalPrice;// int;
    constructor(product, amount){
        this.name = product.name;
        this.price = product.price;
        this.options = product.options;
        this.amount = amount;//int
        this.totalPrice = this.price * amount; //int
    }
}