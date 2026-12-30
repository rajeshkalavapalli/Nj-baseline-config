const villageService = require("./VillageService")

exports.addVillage = async (req, res) => {
    console.log("REEEEEE", req.body)
    try {
        const { VillageName, stateName, DistrictName, municipalityOrCity, WardNo, cluster, isActive } = req.body;
        if (!VillageName) {
            return res.status(400).json({ message: "village name required please add village Name" })
        }

        const villageDetails = {
            VillageName: VillageName,
            MunicipalityOrCity: municipalityOrCity,
            wardNo: WardNo,
            IsActive: isActive,
            stateId: stateName,
            districtId: DistrictName,
            cluster: cluster,
        };
        console.log('vvvvvvvv', villageDetails)

        await villageService.addVillage(villageDetails);
        res.status(201).json({ message: "Village added successfully" })

    } catch (error) {
        console.log("error in creating village", error.message)
        res.status(500).json({ message: "Village not saved" })
    }
}

exports.getVillage = async (req, res) => {
    console.log("REEEEEE", req.body)
    try {
       

        
        await villageService.getVillage();
        res.status(201).json({ message: "Village fetched successfully" })

    } catch (error) {
        console.log("error in fetching village", error.message)
        res.status(500).json({ message: "Village not fetched saved" })
    }
}

exports.getAllVillages = async (req, res) => {
    try {       
        const villages = await villageService.getAllVillages();
        res.status(201).json({ message: "Villages fetched successfully",villages })

    } catch (error) {
        console.log("error in fetching all villages", error.message)
        res.status(500).json({ message: "Villages not fetched" })
    }
}

exports.updateVillage = async (req, res) => {
    try {
        // Which village: from the URL. New values: from the body
        const { villageId } = req.params;
        const { VillageName, stateName, DistrictName, municipalityOrCity, WardNo, cluster, isActive } = req.body;
        if (!VillageName) {
            return res.status(400).json({ message: "Village name is required" })
        }

        const villageDetails = {
            villageId: villageId,
            VillageName: VillageName,
            MunicipalityOrCity: municipalityOrCity,
            wardNo: WardNo,
            IsActive: isActive,
            stateId: stateName,
            districtId: DistrictName,
            cluster: cluster,
        };

        const rowsChanged = await villageService.updateVillage(villageDetails);
        if (rowsChanged === 0) {
            return res.status(404).json({ message: "Village not found" })
        }
        res.status(200).json({ message: "Village updated successfully" })

    } catch (error) {
        console.log("error in updating village", error.message)
        res.status(500).json({ message: "Village not updated" })
    }
}
