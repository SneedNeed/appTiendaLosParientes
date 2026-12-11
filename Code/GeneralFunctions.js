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
}