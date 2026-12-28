module.exports = {
    getAllStates:()=>{
        return`
        SELECT 
        stateId,
        stateName,
        stateCode,
        isActive
        FROM States 
        ORDER BY stateName ASC;
        `
    }
}
