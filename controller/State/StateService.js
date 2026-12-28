const StateDA = require("./StateDA.js")
exports.getStates = async ()=>{
    try{
        const result = await StateDA.getStates();
        console.log("statatatata", result)
        return result

    }catch(error){
        console.log("error to get the states",error.message)
    }

}


