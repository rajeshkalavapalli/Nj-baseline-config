module.exports={
    getAllDistricts:()=>{
        return`SELECT 
        DistrictId,
        DistrictName,
        StateId,
        IsActive
        FROM Districts
        ORDER BY DistrictName ASC
        `
    }
}