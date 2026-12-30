const sql = require("./sql")
const dbFunction = require('../../utils/dbFunctions')

exports.addVillage = async(newVillage)=>{
    const addVillage = await dbFunction.customQuery(sql.addVillage(),newVillage);
    return addVillage
}

exports.getVillage = async(newVillage)=>{
    const getVillage = await dbFunction.customQuery(sql.getVillage());
    return getVillage;
}

exports.getAllVillages = async()=>{
    const getAllVillages = await dbFunction.customQuery(sql.getAllVillages());
    return getAllVillages;
}

exports.updateVillage = async(changedVillage)=>{
    // An UPDATE gives back [how many rows changed]
    const rowsAffected = await dbFunction.customQuery(sql.updateVillage(),changedVillage);
    return rowsAffected[0]
}
