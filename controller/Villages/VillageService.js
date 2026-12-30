const villageDA = require("./villagesDA")
const {generateUUID } = require('../../utils/commonUtils')

exports.addVillage = async(villageDetails)=>{
    try{    
        const newVillage = {
            ...villageDetails,
            villageId:generateUUID(),
            createdOn:new Date()

        }

        return await villageDA.addVillage(newVillage)

    }catch(error){
        console.log("error creating village", error.message)
        throw error
    }
}

exports.getVillage = async(villageDetails)=>{
    try{    
        

        return await villageDA.getVillage()

    }catch(error){
        console.log("error creating village", error.message)
        throw error
    }
}

exports.getAllVillages = async()=>{
    try{    
        const villages = await villageDA.getAllVillages()
        return villages;
    }catch(error){
        console.log("error creating village", error.message)
        throw error
    }
}

exports.updateVillage = async(villageDetails)=>{
    try{
        const changedVillage = {
            ...villageDetails,
            modifiedOn:new Date()
        }

        return await villageDA.updateVillage(changedVillage)

    }catch(error){
        console.log("error updating village", error.message)
        throw error
    }
}
