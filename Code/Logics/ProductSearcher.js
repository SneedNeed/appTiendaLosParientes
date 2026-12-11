class ProductSearcher{
    
    products;
    constructor(){
        if(!DataSaver.hasProductsData()){
            this.products = [
                new Product("Salchicha", 1500000, 0, ["Ranchera", "Americana"]),
                new Product("Arroz", 4500, 0, []),
                new Product("Aceite", 12000, 0, ["Girasol", "Maíz"]),
                new Product("Agua", 2500, 0, []),
                new Product("Leche", 3800, 0, ["Entera", "Deslactosada"]),
                new Product("Huevos", 18000, 0, []),
                new Product("Queso (Mozzarella)", 7500, 0, []),
                new Product('Queso (Campesino)', 8000, 0, []),
                new Product('Queso (Cheddar)', 8000, 0, []),
                new Product('Queso (Peso)', 3000, 1, [], 'kg'),
                new Product("Queso", 28000, 2, []),
                new Product("Pan", 3000, 0, []),
                new Product("Café", 9500, 0, ["Sello Rojo", "Águila Roja"]),
                new Product("Azúcar", 4000, 0, [])
            ];  
            DataSaver.saveProductsData(this.products);
        }else
            this.products = DataSaver.getProductsData();

        this.updateNames();
    }
    updateNames(){
        this.names = new Set([]);
        this.products.forEach(product => this.names.add(product.name.toLowerCase()));
    }
    containsName(name){
        if(this.names.size != this.products.length)
            this.updateNames();
        return this.names.has(name.toLowerCase());
    }

    searchProduct(name /*string*/){
        let result = [];
        this.products.forEach(product=>{
            if((product.name.toLowerCase().startsWith(name.toLowerCase())) || product.searchWord(name))
            {
                result.push(product);
            }
        });
        return result;
    }
}