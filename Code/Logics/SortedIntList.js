class SortedIntList{
    #items;
    #inserted;

    constructor(items = []){
        this.#items = [];
        this.#inserted = new Set();
        items.forEach(item => this.insert(item));
    }

    get length(){
        return this.#items.length;
    }

    insert(value){
        if(!Number.isInteger(value))
            throw new TypeError("SortedIntList only accepts integers");
        if(this.#inserted.has(value))
            return false;
        this.#inserted.add(value);
        this.#items.splice(this.#findPosition(value), 0, value);
        return true;
    }

    contains(value){
        return this.#inserted.has(value);
    }

    get(index){
        return this.#items[index];
    }

    toArray(){
        return [...this.#items];
    }

    //Descending order: first index whose element is smaller than the value
    #findPosition(value){
        let low = 0;
        let high = this.#items.length;
        while(low < high){
            const mid = (low + high) >> 1;
            if(this.#items[mid] >= value)
                low = mid + 1;
            else
                high = mid;
        }
        return low;
    }
}