class ClientSearcher{
    constructor(){
        if(!DataSaver.hasClientsData()){
            this.clients = [];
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