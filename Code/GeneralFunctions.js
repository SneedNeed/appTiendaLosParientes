class General{
    static clearString(text){
        try{
            let result = text.replace(/[^\p{L}\p{N}\s]/gu, "");
            result = result.replace(/\s+/g, " ");
            result = result.trim();

            return result;
        }catch(e){
            return '';
        }
    }
    static capitalize = (text) =>{
        text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    }
    static mergeSortByNameLength(arr) {
        if (arr.length <= 1) {
            return arr;
        }

        const mid = Math.floor(arr.length / 2);
        const left = General.mergeSortByNameLength(arr.slice(0, mid));
        const right = General.mergeSortByNameLength(arr.slice(mid));

        return General.merge(left, right);
    }

    static merge(left, right) {
        const result = [];
        let i = 0;
        let j = 0;

        while (i < left.length && j < right.length) {
            const leftLen = left[i]?.name?.length ?? Infinity;
            const rightLen = right[j]?.name?.length ?? Infinity;

            if (leftLen <= rightLen) {
            result.push(left[i]);
            i++;
            } else {
            result.push(right[j]);
            j++;
            }
        }

        return result.concat(left.slice(i), right.slice(j));
    }

}