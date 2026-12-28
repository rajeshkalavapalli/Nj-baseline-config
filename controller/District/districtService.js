const districtDA = require("./districtDA")

exports.getAllDistricts = async ()=>{
        try{
            const allDistricts = await districtDA.getDistricts()
            return allDistricts;
        }catch(error){
            console.log("error getting all districts", error.message)
        }
}