const sql = require('./sql')
const dbFunction = require("../../utils/dbFunctions")

exports.getDistricts = async()=>{
    const allDistricts = await dbFunction.customQuery(sql.getAllDistricts());
    return allDistricts;
    
}