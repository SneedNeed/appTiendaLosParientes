class ClientSearcher{
    constructor(){
        if(!DataSaver.hasClientsData()){
            this.clients = [
                new Client("Maria", {"Salchicha": 1400, "Arroz": 4200}),
                new Client("Carlos", {}),
                new Client("Ana", {"Aceite": 11500}),
                new Client("Pedro", {}),
                new Client("Lucia", {"Leche": 3500, "Pan": 2800}),
                new Client("Mateo", {}),
                new Client("Sofia", {"Queso": 7000}),
                new Client("David", {}),
                new Client("Valentina", {"Café": 9000, "Azúcar": 3800}),
                new Client("Andrés", {})
            ];
            DataSaver.saveClientsData(this.clients);
        }else
            this.clients = DataSaver.getClientsData();
    }
    constainsClient(name){
        this.clients.forEach(client => {if(name.toLowerCase() == client.name.toLowerCase()) return true});
        return false;
    }
    searchClient(name /*string*/){
        let result = [];
        this.clients.forEach(client=>{
            if(client.name.toLowerCase().startsWith(name.toLowerCase()) || client.searchName(name))
                result.push(client);
        });
        return result;
    }
}