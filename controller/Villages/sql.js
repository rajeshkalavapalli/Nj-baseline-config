
module.exports = {
    addVillage: (newVillage) => {
        return `
        insert into Villages(
        villageId,
        villageName,
        MunicipalityOrCity,
        wardNo,
        IsActive,
        stateId,
        districtId,
        cluster,
        createdOn
        )
        values(
        @villageId,
        @villageName,
        @MunicipalityOrCity,
        @wardNo,
        @IsActive,
        @stateId,
        @districtId,
        @cluster,
        @createdOn
        )
        `
    },
    updateVillage:()=>{
        return`
        UPDATE Villages
        SET
        villageName = @villageName,
        MunicipalityOrCity = @MunicipalityOrCity,
        wardNo = @wardNo,
        IsActive = @IsActive,
        stateId = @stateId,
        districtId = @districtId,
        cluster = @cluster,
        modifiedOn = @modifiedOn
        WHERE villageId = @villageId
        `
    },
    getAllVillages:()=>{
        return`
        SELECT
        v.villageId,
        v.villageName,
        v.MunicipalityOrCity,
        v.wardNo,
        v.IsActive,
        v.cluster,
        s.stateId,
        s.StateName,
        d.DistrictId,
        d.DistrictName
        FROM Villages AS v
        LEFT JOIN States AS s on s.stateId = v.stateId
        LEFT JOIN Districts AS d on d.DistrictId = v.districtId
        ORDER BY s.createdOn DESC

        `
    },
    getVillage:()=>{
        return`
        SELECT
        v.villageId,
        v.villageName,
        v.MunicipalityOrCity,
        v.wardNo,
        v.IsActive,
        v.cluster,
        s.stateId,
        s.StateName,
        d.DistrictId,
        d.DistrictName
        FROM Villages AS v
        LEFT JOIN States AS s on s.stateId = v.stateId
        LEFT JOIN Districts AS d on d.DistrictId = v.districtId
        ORDER BY s.createdOn DESC

        `
    },
}