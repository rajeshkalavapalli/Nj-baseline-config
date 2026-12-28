const districtService = require('./districtService')

exports.getAllDistricts =async (req,res)=>{
try{
    const alldistricts = await districtService.getAllDistricts();
    res.status(200).json({
        message:"fetched sucessfully",
        alldistricts
    })

}catch(error){
    console.log("error getting the districts", error.message)
}
}