const stateService = require('./StateService')

exports.getStates = async (req, res)=>{
        try{
            const getAllStates = await stateService.getStates();
            res.status(200).json({
                message:"States recived sucessfully ",
                getAllStates
            })


        }catch(error){
            console.log("error getting the states", error.message)
        }
}

