const dbFunction = require('../../utils/dbFunctions')
const sql = require('./Sql.js')

exports.getStates= async ()=>{
    const allStates = await dbFunction.customQuery(sql.getAllStates())
    return allStates;
}